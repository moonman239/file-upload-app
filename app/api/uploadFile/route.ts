import { NextRequest, NextResponse } from "next/server"
import { writeFile } from "fs/promises";
export async function POST(request: NextRequest)
{
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    if (file !== null)
    {
        try 
        {
            // save file to storage.
            const fileContents = Buffer.from(await file.arrayBuffer());
            await writeFile("./uploads/" + file.name,fileContents);
            return new NextResponse("file uploaded");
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