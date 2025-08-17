'use client';

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react";
import LoadingSpinner from "./loading-spinner";
import {
    Tooltip,
    TooltipContent,
    TooltipTrigger,
} from "@/components/ui/tooltip"
import { toast } from "sonner"
import { generateShottenURL } from "@/service/irl-shotten";

export function URLShottern() {

    const [link, setLink] = useState<string>('')
    const [shottenURL, setShottenURL] = useState<string>('')
    const [error, setError] = useState<string>('')
    const [loading, setLoading] = useState<boolean>(false)

    function normalizeUrl(raw: string) {
        try {
            const hasScheme = /^([a-z]+):\/\//i.test(raw);
            const url = new URL(hasScheme ? raw : `https://${raw}`);
            return url.toString();
        } catch (e) {
            return null;
        }
    }

    const tryShotteningURL = async () => {
        const normalized = normalizeUrl(link.trim());
        if (!normalized) {
            setError('Please enter a valid URL (e.g., example.com or https://example.com)')
            return
        }
        setError("")
        setLoading(true)

        // const response = normalized
        const response = await generateShottenURL(normalized)
        if (response) {
            setShottenURL(response)
        } else {
            setShottenURL('')
        }

        setLoading(false)
    }

    const copyToClipboard = () => {
        navigator.clipboard.writeText(shottenURL)
        toast.error("Copied to clipboard.")
    }

    return (
        <div className="my-12 w-[800px] mx-auto border bg-white shadow-md rounded p-4 flex flex-col">
            <div className="font-semibold text-center">Enter url to be shottern</div>
            <div className="mt-6 mb-2">
                <Input placeholder="Enter link here" className={`${error ? 'border-destructive' : 'border-input'}`} value={link} onChange={(e) => setLink(e.target.value)} />
                <div className="text-sm text-destructive font-semibold h-6 px-2">{error}</div>
            </div>
            <Button variant="default" disabled={loading} onClick={tryShotteningURL}>
                {
                    loading ? (<LoadingSpinner />) : "Shorten URL"
                }
            </Button>

            {
                shottenURL ? (
                    <div className="border mt-10 rounded p-4 flex flex-col items-center bg-accent">
                        <div className="font-semibold text-center">shottern URL</div>


                        <Tooltip>
                            <TooltipTrigger>
                                <div className="underline italic cursor-pointer hover:text-blue-600" onClick={copyToClipboard}>
                                    {shottenURL}
                                </div>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Click to copy</p>
                            </TooltipContent>
                        </Tooltip>
                    </div>
                ) : null
            }

        </div>
    )
}