import * as QRCode from 'qrcode';

export async function generateQRCode(text: string, size?: number): Promise<string> {

    const options: QRCode.QRCodeToStringOptions = {
        type: 'terminal',
        width: size ? Number(size) : undefined
    };

    return await QRCode.toString(text, options);
}