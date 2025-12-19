import Resolver from '@forge/resolver';
import ForgeUI, { 
  render, 
  Macro,
  Text,
  Heading,
  Form,
  TextField,
  TextArea,
  Select,
  Option,
  Button,
  Fragment,
  useState,
  Strong,
  SectionMessage,
  useProductContext,
  useAction
} from '@forge/ui';
import { storage } from '@forge/api';
import { saveIntake, getIntake, updateIntake } from './backend/storage';
import { triageIntake } from './backend/triage';
import { createIssue, formatIssueDescription } from './backend/jira';
import { addComment, formatTriageComment, getPageLabels } from './backend/confluence';

// ===== RESOLVER (BACKEND) =====
const resolver = new Resolver();

resolver.define('saveIntake', async (req) => {
  const { pageId, macroId, data } = req.payload;
  
  try {
    const saved = await saveIntake(pageId, macroId, data);
    return { success: true, data: saved };
  } catch (error) {
    console.error('Error saving intake:', error);
    return { success: false, error: error.message };
  }
});

resolver.define('getStatus', async (req) => {
  const { pageId, macroId } = req.payload;
  
  try {
    const intake = await getIntake(pageId, macroId);
    return { success: true, data: intake || null };
  } catch (error) {
    console.error('Error getting status:', error);
    return { success: false, error: error.message };
  }
});

resolver.define('runTriage', async (req) => {
  const { pageId, macroId, config } = req.payload;
  
  try {
    const intake = await getIntake(pageId, macroId);
    if (!intake) {
      throw new Error('No intake data found. Please save the form first.');
    }

    const triageResult = triageIntake(intake, config);
    const updated = await updateIntake(pageId, macroId, {
      status: 'TRIAGED',
      triage: triageResult
    });
    
    return { success: true, data: updated };
  } catch (error) {
    console.error('Error running triage:', error);
    return { success: false, error: error.message };
  }
});

resolver.define('createJiraTicket', async (req) => {
  const { pageId, macroId, config } = req.payload;
  
  try {
    const intake = await getIntake(pageId, macroId);
    if (!intake) {
      throw new Error('No intake data found.');
    }
    if (!intake.triage) {
      throw new Error('Please run triage first.');
    }

    const { triage } = intake;
    const projectKey = config.jiraProjectKey || 'FDE';
    const issueType = config.defaultIssueType || 'Task';

    const baseUrl = req.context.siteUrl || '';
    intake.confluencePageUrl = `${baseUrl}/wiki/pages/${pageId}`;

    const description = formatIssueDescription(intake, triage);
    const labels = ['fde-autopilot', 'customer-feedback'];
    if (intake.tags) {
      labels.push(...intake.tags.split(',').map(t => t.trim().toLowerCase()));
    }

    const jiraIssue = await createIssue({
      projectKey,
      issueType: triage.triageJson.type === 'Bug' ? 'Bug' : issueType,
      summary: intake.summary || 'Customer Feedback',
      description,
      labels,
      priority: triage.triageJson.priority,
      components: triage.triageJson.component !== 'General' ? [triage.triageJson.component] : []
    });

    const updated = await updateIntake(pageId, macroId, {
      status: 'TICKET_CREATED',
      jiraIssueKey: jiraIssue.issueKey,
      jiraIssueUrl: jiraIssue.issueUrl
    });

    try {
      const commentBody = formatTriageComment(intake, triage, jiraIssue);
      await addComment(pageId, commentBody);
    } catch (commentError) {
      console.error('Error adding comment:', commentError);
    }

    return { success: true, data: updated };
  } catch (error) {
    console.error('Error creating Jira ticket:', error);
    return { success: false, error: error.message };
  }
});

export async function triggerHandler(event, context) {
  console.log('Trigger event received:', event);
  try {
    const pageId = event.page?.id;
    if (!pageId) return;
    
    const labels = await getPageLabels(pageId);
    console.log('Page labels:', labels.map(l => l.name));
  } catch (error) {
    console.error('Error in trigger handler:', error);
  }
}

export const handler = resolver.getDefinitions();

// ===== UI (FRONTEND) =====
const App = () => {
  const context = useProductContext();
  const pageId = context?.extension?.content?.id;
  const macroId = context?.extension?.macro?.instanceId;
  const config = context?.extension?.config || {};

  const [status, setStatus] = useState('NEW');
  const [intake, setIntake] = useState(null);

  const onSave = async (formValues) => {
    const { invoke } = useAction();
    const result = await invoke('saveIntake', {
      pageId,
      macroId,
      data: formValues
    });

    if (result.success) {
      setStatus(result.data.status);
      setIntake(result.data);
    }
  };

  const onTriage = async () => {
    const { invoke } = useAction();
    const result = await invoke('runTriage', { pageId, macroId, config });
    if (result.success) {
      setStatus(result.data.status);
      setIntake(result.data);
    }
  };

  const onCreateTicket = async () => {
    const { invoke } = useAction();
    const result = await invoke('createJiraTicket', { pageId, macroId, config });
    if (result.success) {
      setStatus(result.data.status);
      setIntake(result.data);
    }
  };

  return (
    <Fragment>
      <Heading size="medium">🚀 FDE Intake</Heading>
      <Text>Forward-Deployed Engineer feedback intake and automated triage.</Text>

      <Form onSubmit={onSave} submitButtonText="Save Intake">
        <TextField
          label="Customer / Account"
          name="customer"
          defaultValue={intake?.customer || ''}
        />
        <Select label="Product Area" name="productArea" defaultValue={intake?.productArea || ''}>
          <Option label="Select..." value="" />
          <Option label="Authentication" value="Authentication" />
          <Option label="Billing" value="Billing" />
          <Option label="Search" value="Search" />
          <Option label="Settings" value="Settings" />
          <Option label="Integrations" value="Integrations" />
          <Option label="UI/Frontend" value="UI" />
          <Option label="Performance" value="Performance" />
          <Option label="Data" value="Data" />
        </Select>
        <TextField
          label="Issue Summary"
          name="summary"
          defaultValue={intake?.summary || ''}
          isRequired
        />
        <TextArea
          label="What Happened?"
          name="whatHappened"
          defaultValue={intake?.whatHappened || ''}
          isRequired
        />
        <TextArea
          label="Expected Behavior"
          name="expected"
          defaultValue={intake?.expected || ''}
        />
        <TextArea
          label="Steps to Reproduce"
          name="reproSteps"
          defaultValue={intake?.reproSteps || ''}
        />
        <Select label="Impact" name="impact" defaultValue={intake?.impact || 'Minor'}>
          <Option label="Outage" value="Outage" />
          <Option label="Major" value="Major" />
          <Option label="Minor" value="Minor" />
          <Option label="Cosmetic" value="Cosmetic" />
        </Select>
        <TextField
          label="Tags"
          name="tags"
          defaultValue={intake?.tags || ''}
        />
      </Form>

      <Button text="Run Triage" onClick={onTriage} disabled={status === 'NEW'} />
      <Button text="Create Jira Ticket" onClick={onCreateTicket} disabled={status !== 'TRIAGED'} />

      <Text><Strong>Status:</Strong> {status}</Text>

      {intake && intake.triage && (
        <Fragment>
          <Heading size="small">Triage Results</Heading>
          <Text>{intake.triage.humanSummary}</Text>
        </Fragment>
      )}

      {intake && intake.jiraIssueKey && (
        <Fragment>
          <Heading size="small">Jira Ticket</Heading>
          <Text><Strong>Key:</Strong> {intake.jiraIssueKey}</Text>
          <Text>{intake.jiraIssueUrl}</Text>
        </Fragment>
      )}

      <Text>Config: Project = {config.jiraProjectKey || 'FDE'}</Text>
    </Fragment>
  );
};

export const run = render(<Macro app={<App />} />);
