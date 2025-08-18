import { type NextRequest, NextResponse } from 'next/server';
import PdfParse from 'pdf-parse';

export async function POST(request: NextRequest) {
  try {
    const buffer = await request.arrayBuffer();
    const data = await PdfParse(Buffer.from(buffer));
    const result = extractTag(data.text, /\d{4}-.*/g);

    return new NextResponse(result, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain',
      },
    });
  } catch (error) {
    console.error('Error processing PDF: ', error);
    return new NextResponse(`Error processing file: ${error}`, { status: 500 });
  }
}

function extractTag(data: string, regex?: RegExp): string {
  if (!regex) {
    return data;
  }
  const match = data.match(regex);
  return match ? match.join('\n') : '';
}

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '200mb',
    },
  },
};
