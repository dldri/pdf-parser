import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function Home() {
  return (
    <div className="m-4 grid w-1/2 grid-cols-3 gap-4">
      <Input className="col-span-2" id="inpFile" type="file" />
      <Button id="btnUpload" type="button">
        Upload
      </Button>
      <Textarea className="col-span-3 h-64" />
    </div>
  );
}
