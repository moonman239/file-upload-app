import { NextRequest, NextResponse } from "next/server"
import {put} from "@vercel/blob";
export async function POST(request: NextRequest)
{
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    if (file !== null)
    {
        try 
        {
            // save file to Vercel Blob.
            const fileContents = Buffer.from(await file.arrayBuffer());
            const {url} = await put("userUploads/" + file.name,fileContents, {access:"public"}); // interestingly similar to "writeFile" from earlier
            // all blobs are public - do NOT upload anything private.
            console.log(`file uploaded to ${url}`);
            return NextResponse.json({url});
        }
        catch (e)
        {
            console.error(`could not save file: ${e}`);
            return new NextResponse("could not save file",{status:500});
        }
    }
    else
        return new NextResponse("missing file",{status:400});
}