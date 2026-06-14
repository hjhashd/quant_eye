
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');

    if (!code) {
        return NextResponse.json({ error: 'Fund code is required' }, { status: 400 });
    }

    try {
        // Eastmoney (Tiantian Fund) JSONP API
        // Returns format: jsonpgz({"fundcode":"...","name":"...","jzrq":"...","dwjz":"...","gsz":"...","gszzl":"...","gztime":"..."});
        const response = await fetch(`http://fundgz.1234567.com.cn/js/${code}.js?rt=${Date.now()}`, {
            headers: {
                'Referer': 'http://fund.eastmoney.com/',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });

        if (!response.ok) {
            throw new Error(`Upstream API failed: ${response.status}`);
        }

        const text = await response.text();

        // Extract JSON from JSONP format
        // Matches content inside jsonpgz(...)
        const match = text.match(/jsonpgz\((.*)\);/);

        if (!match || !match[1]) {
            // Sometimes it returns just empty or different format if invalid code
            return NextResponse.json({ error: 'Invalid response from fund provider or fund not found' }, { status: 404 });
        }

        const data = JSON.parse(match[1]);

        return NextResponse.json(data);

    } catch (error) {
        console.error('Fund API Error:', error);
        return NextResponse.json({ error: 'Failed to fetch fund data' }, { status: 500 });
    }
}
