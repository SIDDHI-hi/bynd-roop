from rembg import remove
import sys
import os

def process_image(input_path, output_path):
    print(f"⏳ Processing {input_path}...")
    
    try:
        with open(input_path, 'rb') as i:
            input_data = i.read()
            
        # This is where the magic happens
        output_data = remove(input_data)
        
        with open(output_path, 'wb') as o:
            o.write(output_data)
            
        print(f"✅ Success! Transparent image saved to: {output_path}")
        
    except Exception as e:
        print(f"❌ Error processing image: {e}")

if __name__ == "__main__":
    # You can pass filenames as arguments, or just hardcode them here
    input_file = "roop-full.png"  # The image you downloaded from me
    output_file = "roop-avatar.png"
    
    # Make sure the input file actually exists before running
    if os.path.exists(input_file):
        process_image(input_file, output_file)
    else:
        print(f"⚠️ Could not find {input_file}. Make sure it's in the same folder as this script.")