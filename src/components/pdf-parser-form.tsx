'use client';
import { type ChangeEvent, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export function PDFParserForm() {
  const [textValue, setTextValue] = useState('');
  const handleFile = async (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      const selectedFile: File = event.target.files[0];
      const response = await fetch('/api/extract-text', {
        method: 'POST',
        body: selectedFile,
      });
      setTextValue(await response.text());
    }
  };

  return (
    <div className="m-4 grid w-1/2 grid-cols-3 gap-4">
      <Input
        className="col-span-2"
        id="inpFile"
        onChange={handleFile}
        type="file"
      />
      <Button id="btnUpload" onClick={() => setTextValue('test')} type="button">
        Upload
      </Button>
      <Textarea
        className="col-span-3 h-64"
        id="resultText"
        readOnly
        value={textValue}
      />
    </div>
  );
}
