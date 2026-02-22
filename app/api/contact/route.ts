import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    const body = await req.json();
    const { name, email, budget, message } = body;

    // Validation
    if (!name || !email || !message) {
        return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // For now: log the submission (add Resend/Nodemailer later)
    console.log('Contact form submission:', { name, email, budget, message });

    return NextResponse.json({ success: true, message: 'Message received!' });
}
