#!/usr/bin/env python3
"""
Research to Slide Generator
Converts research documents into presentation slides
"""

import re
import sys
from typing import List, Dict


class ResearchParser:
    """Parse research text and extract key sections"""
    
    def __init__(self, text: str):
        self.text = text
        self.sections = []
        
    def parse(self) -> List[Dict[str, any]]:
        """Parse the research text into structured sections"""
        # Split by markdown headers or double newlines
        lines = self.text.strip().split('\n')
        current_section = {'title': '', 'content': []}
        
        for line in lines:
            # Check for markdown headers
            if line.startswith('#'):
                if current_section['title'] or current_section['content']:
                    self.sections.append(current_section)
                # Extract title without markdown syntax
                title = re.sub(r'^#+\s*', '', line).strip()
                current_section = {'title': title, 'content': []}
            elif line.strip():
                current_section['content'].append(line.strip())
        
        # Add the last section
        if current_section['title'] or current_section['content']:
            self.sections.append(current_section)
        
        # If no headers found, create sections from paragraphs
        if not self.sections:
            paragraphs = self.text.strip().split('\n\n')
            for i, para in enumerate(paragraphs):
                if para.strip():
                    # First paragraph becomes title slide
                    if i == 0:
                        title = para.strip().split('\n')[0][:100]
                        self.sections.append({'title': title, 'content': []})
                    else:
                        self.sections.append({'title': f'Section {i}', 'content': [para.strip()]})
        
        return self.sections


class SlideGenerator:
    """Generate slides from parsed research sections"""
    
    def __init__(self, sections: List[Dict[str, any]]):
        self.sections = sections
        
    def generate_html(self) -> str:
        """Generate HTML slides"""
        html = """<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Research Presentation</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background: #f0f0f0;
        }
        .slide {
            width: 800px;
            height: 600px;
            margin: 20px auto;
            padding: 40px;
            background: white;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            page-break-after: always;
            box-sizing: border-box;
        }
        .slide h1 {
            color: #2c3e50;
            border-bottom: 3px solid #3498db;
            padding-bottom: 10px;
            margin-bottom: 20px;
            font-size: 2em;
        }
        .slide .content {
            font-size: 1.1em;
            line-height: 1.6;
            color: #34495e;
        }
        .slide ul {
            margin-top: 10px;
        }
        .slide li {
            margin-bottom: 10px;
        }
        @media print {
            .slide {
                margin: 0;
                box-shadow: none;
            }
        }
    </style>
</head>
<body>
"""
        
        for section in self.sections:
            html += '    <div class="slide">\n'
            if section['title']:
                html += f'        <h1>{self._escape_html(section["title"])}</h1>\n'
            
            if section['content']:
                html += '        <div class="content">\n'
                # Convert content to bullet points if multiple items
                if len(section['content']) > 1:
                    html += '            <ul>\n'
                    for item in section['content']:
                        html += f'                <li>{self._escape_html(item)}</li>\n'
                    html += '            </ul>\n'
                else:
                    html += f'            <p>{self._escape_html(section["content"][0])}</p>\n'
                html += '        </div>\n'
            
            html += '    </div>\n\n'
        
        html += """</body>
</html>"""
        
        return html
    
    def generate_markdown(self) -> str:
        """Generate Markdown slides (Marp compatible)"""
        markdown = "---\nmarp: true\ntheme: default\n---\n\n"
        
        for section in self.sections:
            title = section.get('title', 'Untitled')
            markdown += "# " + title + "\n\n"
            
            if section['content']:
                for item in section['content']:
                    markdown += "- " + item + "\n"
            
            markdown += "\n---\n\n"
        
        return markdown
    
    @staticmethod
    def _escape_html(text: str) -> str:
        """Escape HTML special characters"""
        return (text.replace('&', '&amp;')
                   .replace('<', '&lt;')
                   .replace('>', '&gt;')
                   .replace('"', '&quot;')
                   .replace("'", '&#39;'))


def main():
    """Main CLI interface"""
    if len(sys.argv) < 2:
        print("Usage: python slide_generator.py <input_file> [output_file]")
        print("  Generates HTML slides from research text")
        print("\nExample:")
        print("  python slide_generator.py research.txt slides.html")
        sys.exit(1)
    
    input_file = sys.argv[1]
    output_file = sys.argv[2] if len(sys.argv) > 2 else "slides.html"
    
    # Read input file
    try:
        with open(input_file, 'r', encoding='utf-8') as f:
            research_text = f.read()
    except FileNotFoundError:
        print(f"Error: File '{input_file}' not found")
        sys.exit(1)
    except Exception as e:
        print(f"Error reading file: {e}")
        sys.exit(1)
    
    # Parse research
    parser = ResearchParser(research_text)
    sections = parser.parse()
    
    if not sections:
        print("Warning: No content parsed from input file")
        sys.exit(1)
    
    # Generate slides
    generator = SlideGenerator(sections)
    
    # Determine format based on output file extension
    if output_file.endswith('.md'):
        output = generator.generate_markdown()
    else:
        output = generator.generate_html()
    
    # Write output
    try:
        with open(output_file, 'w', encoding='utf-8') as f:
            f.write(output)
        print(f"✓ Successfully generated {len(sections)} slides")
        print(f"✓ Output saved to: {output_file}")
    except Exception as e:
        print(f"Error writing output file: {e}")
        sys.exit(1)


if __name__ == "__main__":
    main()
