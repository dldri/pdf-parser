import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function Home() {
  return (
    <>
      <Input id="inpFile" type="file" />
      <Button id="btnUploa" type="button">
        Upload
      </Button>
      <Textarea className="w-vw" />
    </>
  );
}
