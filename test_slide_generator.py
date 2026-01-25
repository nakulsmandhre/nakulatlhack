#!/usr/bin/env python3
"""
Simple tests for the slide generator
"""

import os
import sys
from slide_generator import ResearchParser, SlideGenerator


def test_parser_with_markdown_headers():
    """Test parsing research with markdown headers"""
    text = """# Title
Content here

## Section 1
Point 1
Point 2

## Section 2
Point 3"""
    
    parser = ResearchParser(text)
    sections = parser.parse()
    
    assert len(sections) == 3, f"Expected 3 sections, got {len(sections)}"
    assert sections[0]['title'] == 'Title', f"Expected 'Title', got {sections[0]['title']}"
    assert sections[1]['title'] == 'Section 1', f"Expected 'Section 1', got {sections[1]['title']}"
    assert sections[2]['title'] == 'Section 2', f"Expected 'Section 2', got {sections[2]['title']}"
    print("✓ test_parser_with_markdown_headers passed")


def test_parser_with_plain_text():
    """Test parsing plain text without headers"""
    text = """First paragraph

Second paragraph

Third paragraph"""
    
    parser = ResearchParser(text)
    sections = parser.parse()
    
    assert len(sections) > 0, "Expected at least one section"
    print("✓ test_parser_with_plain_text passed")


def test_html_generation():
    """Test HTML slide generation"""
    sections = [
        {'title': 'Test Title', 'content': ['Point 1', 'Point 2']},
        {'title': 'Test Section', 'content': ['Content here']}
    ]
    
    generator = SlideGenerator(sections)
    html = generator.generate_html()
    
    assert 'Test Title' in html, "Title not found in HTML"
    assert 'Point 1' in html, "Content not found in HTML"
    assert '<div class="slide">' in html, "Slide div not found"
    print("✓ test_html_generation passed")


def test_markdown_generation():
    """Test Markdown slide generation"""
    sections = [
        {'title': 'Test Title', 'content': ['Point 1', 'Point 2']},
    ]
    
    generator = SlideGenerator(sections)
    markdown = generator.generate_markdown()
    
    assert '# Test Title' in markdown, "Title not found in Markdown"
    assert '- Point 1' in markdown, "Content not found in Markdown"
    assert '---' in markdown, "Slide separator not found"
    print("✓ test_markdown_generation passed")


def test_end_to_end():
    """Test complete workflow"""
    # Create test input
    test_input = "test_input.txt"
    test_output = "test_output.html"
    
    try:
        with open(test_input, 'w') as f:
            f.write("# Test\n\nThis is a test\n\n## Section\n\nTest content")
        
        # Parse and generate
        with open(test_input, 'r') as f:
            text = f.read()
        
        parser = ResearchParser(text)
        sections = parser.parse()
        generator = SlideGenerator(sections)
        html = generator.generate_html()
        
        with open(test_output, 'w') as f:
            f.write(html)
        
        # Verify output exists
        assert os.path.exists(test_output), "Output file not created"
        
        # Verify content
        with open(test_output, 'r', encoding='utf-8') as f:
            content = f.read()
        assert 'Test' in content, "Test title not in output"
        
        print("✓ test_end_to_end passed")
        
    finally:
        # Cleanup
        if os.path.exists(test_input):
            os.remove(test_input)
        if os.path.exists(test_output):
            os.remove(test_output)


if __name__ == "__main__":
    print("Running tests...")
    test_parser_with_markdown_headers()
    test_parser_with_plain_text()
    test_html_generation()
    test_markdown_generation()
    test_end_to_end()
    print("\n✓ All tests passed!")
