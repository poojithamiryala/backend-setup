import { Controller } from "../decorators/controller.decorator";
import { Post, Get } from "../decorators/route.decorator";
import { Request, Response } from "express";
import { createShortUrl, getShortUrl } from "../services/url.service";

@Controller('/url')
export class UrlController {

    @Get('/:shortCode')
    public async getShortUrl(req: Request, res: Response): Promise<void> {
        try {
            const shortCode = req.params['shortCode']?.trim();

            // Validate input
            if (!shortCode || shortCode.length < 1) {
                this.setNoCacheHeaders(res);
                res.status(400).json({ error: 'Short code is required' });
                return;
            }
            // Check if client has cached version
            const clientETag = req.headers['if-none-match'];
            const currentETag = `short-${shortCode}`;

            // If client has same ETag, resource hasn't changed
            if (clientETag === currentETag) {
                // Resource unchanged - send 304 Not Modified
                this.setCacheHeaders(res, 86400, currentETag);
                res.status(304).end();
                return;
            }

            const longUrl = await getShortUrl(shortCode);

            if (!longUrl) {
                // Cache 404s briefly to prevent abuse
                this.setCacheHeaders(res, 300, `not-found-${shortCode}`);
                res.status(404).json({ error: 'Short URL not found' });
                return;
            }

            // Set cache headers for successful redirects
            this.setCacheHeaders(res, 86400, `short-${shortCode}`);
            res.redirect(302, longUrl);

        } catch (error) {
            console.error('Error in getShortUrl:', error);
            this.setNoCacheHeaders(res);
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    @Post('/shorten')
    public async createShortUrl(req: Request, res: Response): Promise<void> {
        try {
            const { url } = req.body;

            // Validate input
            if (!url || typeof url !== 'string') {
                this.setNoCacheHeaders(res);
                res.status(400).json({ error: 'URL is required' });
                return;
            }

            const trimmedUrl = url.trim();

            // Enhanced URL validation
            if (!this.isValidUrl(trimmedUrl)) {
                this.setNoCacheHeaders(res);
                res.status(400).json({
                    error: 'Invalid URL format. Only HTTP/HTTPS URLs are allowed.'
                });
                return;
            }

            const shortUrl = await createShortUrl(trimmedUrl);

            // Cache successful responses briefly
            this.setCacheHeaders(res, 3600, `shortened-${shortUrl}`);

            res.status(201).json({
                shortUrl,
                originalUrl: trimmedUrl,
                message: 'URL shortened successfully'
            });

        } catch (error) {
            console.error('Error in createShortUrl:', error);
            this.setNoCacheHeaders(res);
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    // Private helper methods
    private setNoCacheHeaders(res: Response): void {
        res.set({
            'Cache-Control': 'no-cache, no-store, must-revalidate',
            'Pragma': 'no-cache',
            'Expires': '0'
        });
    }

    private setCacheHeaders(res: Response, maxAge: number, etag?: string): void {
        const headers: Record<string, string> = {
            'Cache-Control': `public, max-age=${maxAge}, must-revalidate`,
            'Vary': 'Accept-Encoding'
        };

        if (etag) {
            headers['ETag'] = etag;
            headers['Last-Modified'] = new Date().toUTCString();
        }

        res.set(headers);
    }

    private isValidUrl(url: string): boolean {
        try {
            const urlObj = new URL(url);
            return ['http:', 'https:'].includes(urlObj.protocol);
        } catch {
            return false;
        }
    }
}