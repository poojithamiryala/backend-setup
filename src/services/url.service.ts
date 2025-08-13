import { toBase62 } from "../utils/helper";
import RedisUtils from "../utils/redis.utils";
import Counter from "../counter";

export async function getShortUrl(_bigUrl: string): Promise<string | null> {
    const url = await RedisUtils.get(`short-url:${_bigUrl}`);
    if (url) {
        return url;
    }
    return null;
}

export async function createShortUrl(_bigUrl: string): Promise<string> {
    // check in redis 
    // TODO: Implement Redis check
    const url = await RedisUtils.get(`long-url:${_bigUrl}`);
    if (url) {
        return url;
    }

    // check in db
    // TODO: Implement database check

    // get incrementor 
    // TODO: Implement incrementor logic
    const count = await Counter.getInstance().getNextValue();
    console.log(`✅ Redis: Counter value: ${count}`);

    const shortUrl = toBase62(count);
    console.log(`✅ Short URL: ${shortUrl}`);

    await RedisUtils.set(`short-url:${shortUrl}`, _bigUrl, 60*60*24*30); // 30 days
    await RedisUtils.set(`long-url:${_bigUrl}`, shortUrl, 60*60*24*30); // 30 days
    console.log(`✅ Redis: Saved short URL: ${shortUrl} to ${_bigUrl}`);
    
    // save to db
    // TODO: Implement db save

    return shortUrl;
}