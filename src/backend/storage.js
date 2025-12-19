import { storage } from '@forge/api';

/**
 * Save or update an intake record
 * @param {string} pageId - Confluence page ID
 * @param {string} macroId - Macro instance ID
 * @param {object} intakeData - Intake data
 */
export async function saveIntake(pageId, macroId, intakeData) {
  const key = `intake:${pageId}:${macroId}`;
  const timestamp = new Date().toISOString();
  
  const record = {
    pageId,
    macroId,
    ...intakeData,
    timestamp: intakeData.timestamp || timestamp,
    updatedAt: timestamp,
    status: intakeData.status || 'NEW'
  };
  
  await storage.set(key, record);
  return record;
}

/**
 * Get an intake record
 * @param {string} pageId - Confluence page ID
 * @param {string} macroId - Macro instance ID
 */
export async function getIntake(pageId, macroId) {
  const key = `intake:${pageId}:${macroId}`;
  return await storage.get(key);
}

/**
 * Update intake record with new fields
 * @param {string} pageId - Confluence page ID
 * @param {string} macroId - Macro instance ID
 * @param {object} updates - Fields to update
 */
export async function updateIntake(pageId, macroId, updates) {
  const existing = await getIntake(pageId, macroId);
  if (!existing) {
    throw new Error('Intake record not found');
  }
  
  const updated = {
    ...existing,
    ...updates,
    updatedAt: new Date().toISOString()
  };
  
  const key = `intake:${pageId}:${macroId}`;
  await storage.set(key, updated);
  return updated;
}

/**
 * List all intake records for a page
 * @param {string} pageId - Confluence page ID
 */
export async function listIntakesByPage(pageId) {
  // Note: Forge storage doesn't support prefix queries efficiently
  // For MVP, we'll use a single intake per macro instance
  // Future: could maintain a page index
  return [];
}
