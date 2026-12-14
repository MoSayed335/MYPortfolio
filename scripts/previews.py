"""Run after reviewing new documents. Requires pymupdf and Pillow."""
import json, subprocess
from pathlib import Path
import pymupdf
from PIL import Image, ImageOps
docs = json.loads(subprocess.check_output(['node','--input-type=module','-e',"import {certificates,resumes} from './src/data.js';console.log(JSON.stringify([...certificates,...resumes]))"]))
out=Path('public/previews')
out.mkdir(exist_ok=True, parents=True)
for doc in docs:
    path=Path(doc['file'])
    if path.suffix.lower()=='.pdf':
        with pymupdf.open(path) as pdf:
            for i,page in enumerate(pdf):
                pix=page.get_pixmap(matrix=pymupdf.Matrix(2.5,2.5))
                img=Image.frombytes('RGB',(pix.width,pix.height),pix.samples)
                img.save(out/f"{doc['id']}-{i}.webp",quality=90)
                if i==0: thumb=img.copy()
    else:
        thumb=ImageOps.exif_transpose(Image.open(path))
    thumb.thumbnail((640,720))
    thumb.save(out/f"{doc['id']}.webp",quality=82)
