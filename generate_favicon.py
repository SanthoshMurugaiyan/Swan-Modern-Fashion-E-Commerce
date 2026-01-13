from PIL import Image, ImageDraw

def create_circular_favicon(input_path, output_path):
    try:
        img = Image.open(input_path).convert("RGBA")
        size = min(img.size)
        
        # Create a circle mask
        mask = Image.new("L", img.size, 0)
        draw = ImageDraw.Draw(mask)
        draw.ellipse((0, 0, size, size), fill=255)
        
        # Apply mask
        output = Image.new("RGBA", img.size)
        output.paste(img, (0, 0), mask=mask)
        
        # Crop to the circle
        output = output.crop((0, 0, size, size))
        
        # Resize to standard favicon size (optional but good practice)
        output = output.resize((64, 64), Image.Resampling.LANCZOS)
        
        output.save(output_path, "PNG")
        print(f"Successfully created {output_path}")
    except Exception as e:
        print(f"Error creating favicon: {e}")

if __name__ == "__main__":
    create_circular_favicon("s:/E-commerce website/swan-logo.png", "s:/E-commerce website/swan-favicon.png")
