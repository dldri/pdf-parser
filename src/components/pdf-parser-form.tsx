'use client';
import { type ChangeEvent, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export function PDFParserForm() {
  const [textValue, setTextValue] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (selectedFile) {
      try {
        const response = await fetch('/api/extract-text', {
          method: 'POST',
          body: selectedFile,
        });
        const text = await response.text();
        toast.success('File uploaded');
        setTextValue(text);
      } catch (error) {
        console.error('Error uploading file: ', error);
        setTextValue('Error uploading file: ');
      }
    } else {
      setTextValue('No file chosen');
    }
  };

  const handleDoubleClick = () => {
    const textarea = document.getElementById(
      'resultText'
    ) as HTMLTextAreaElement;
    if (textarea) {
      textarea.select();
      navigator.clipboard.writeText(textarea.value).then(() => {
        toast.info('Success! Contents copied to clipboard.');
      });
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
      <Button id="btnUpload" onClick={handleUpload} type="button">
        Upload
      </Button>
      <Textarea
        className="col-span-3 h-64"
        id="resultText"
        onDoubleClick={handleDoubleClick}
        readOnly
        value={textValue}
      />
    </div>
  );
}
