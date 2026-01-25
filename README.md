# Research to Slide Generator

A simple Python tool that converts research documents into presentation slides.

## Features

- 📄 Parse research text with markdown headers or plain text
- 🎨 Generate beautiful HTML slides ready for presentation
- 📊 Support for markdown output (Marp compatible)
- 🚀 Easy-to-use command-line interface

## Installation

No dependencies required! Just Python 3.6+

```bash
# Clone the repository
git clone https://github.com/nakulsmandhre/nakulatlhack.git
cd nakulatlhack

# Make the script executable (optional)
chmod +x slide_generator.py
```

## Usage

```bash
# Generate HTML slides from research text
python slide_generator.py example_research.txt slides.html

# Generate Markdown slides
python slide_generator.py example_research.txt slides.md
```

### Input Format

The tool accepts research text in two formats:

1. **Markdown format** with headers:
```markdown
# Main Title

Introduction text here

## Section 1

Content for section 1
Multiple lines supported

## Section 2

Content for section 2
```

2. **Plain text** separated by blank lines:
```
Main Title

First paragraph becomes a slide

Second paragraph becomes another slide
```

### Output Formats

- **HTML** (default): Generates a standalone HTML file with styled slides
- **Markdown**: Generates Marp-compatible markdown for further processing

## Example

An example research document is included in `example_research.txt`. Try it out:

```bash
python slide_generator.py example_research.txt my_slides.html
```

Then open `my_slides.html` in your web browser to view the presentation!

## Features in Detail

### Automatic Section Detection
- Detects markdown headers (#, ##, ###) as slide titles
- Falls back to paragraph-based sections for plain text
- Converts content into bullet points automatically

### Professional Styling
- Clean, modern design
- Print-ready CSS for PDF export
- Responsive layout

### Easy to Customize
- Edit the CSS in `slide_generator.py` to change colors and fonts
- Modify the HTML template for different layouts

## Contributing

Feel free to open issues or submit pull requests!

## License

MIT License - feel free to use this for your presentations!