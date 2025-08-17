import axios from "axios";
import { toast } from "sonner";

export async function generateShottenURL(link: string): Promise<string | null> {
    try {
        const response = await axios.post("https://api-ssl.bitly.com/v4/shorten", {
            long_url: link,
            domain: "bit.ly"
        },
            {
                headers: {
                    Authorization: `Bearer ${process.env.NEXT_PUBLIC_TOKEN}`,
                    "Content-Type": "application/json",
                },
            })

        return response.data.link
    } catch (error: any) {
        console.log(error)
        toast.error(error?.response?.data.message)
        return null
    }
}