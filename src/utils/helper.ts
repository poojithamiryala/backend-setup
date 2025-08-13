function toBase62(number: number): string {
    const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let result = "";

    if (number === 0) {
        return ALPHABET[0] || '';
    }

    while (number > 0) {
        const remainder = number % 62;
        result = ALPHABET[remainder] + result;
        number = Math.floor(number / 62);
    }

    return result;
}

const getServerDomain = (req: any): string => {
    const protocol = req.headers.get('x-forwarded-proto') || 'http';
    const host = req.headers.get('host') || 'localhost:3000';
    return `${protocol}://${host}`;
};


export { toBase62, getServerDomain };