'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export function PDFParserForm() {
  const [textValue, setTextValue] = useState('');
  return (
    <div className="m-4 grid w-1/2 grid-cols-3 gap-4">
      <Input className="col-span-2" id="inpFile" type="file" />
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
