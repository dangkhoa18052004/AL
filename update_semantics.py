import os
from bs4 import BeautifulSoup
import re

target_dir = r"d:\automationland\automationland"

def update_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Use html.parser which is built-in and preserves mostly everything
    soup = BeautifulSoup(content, 'html.parser')
    modified = False
    
    # Find all divs and replace conditionally
    divs = soup.find_all('div')
    for tag in divs:
        # Check header
        tag_id = tag.get('id', '')
        tag_classes = tag.get('class', [])
        tag_class_str = ' '.join(tag_classes)
        
        if tag_id.startswith('header-') or 'header-area' in tag_class_str:
            tag.name = 'header'
            modified = True
        elif tag_id == 'site-navigation' or 'main-navigation' in tag_class_str:
            tag.name = 'nav'
            modified = True
        elif tag_id == 'content' or 'site-content' in tag_class_str:
            tag.name = 'main'
            modified = True
        elif tag_id.startswith('footer-') or 'footer-area' in tag_class_str:
            tag.name = 'footer'
            modified = True

    if modified:
        # Write back preserving original strings if possible, though bs4 alters some whitespace
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(str(soup))
        return True
    return False

changed_count = 0
for root, dirs, files in os.walk(target_dir):
    for file in files:
        if file.endswith('.html'):
            filepath = os.path.join(root, file)
            print(f"Checking {filepath}...")
            try:
                if update_file(filepath):
                    print(f"Updated: {filepath}")
                    changed_count += 1
            except Exception as e:
                print(f"Error processing {filepath}: {e}")

print(f"\nDone. Successfully updated {changed_count} files.")
