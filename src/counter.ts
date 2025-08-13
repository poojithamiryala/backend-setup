import RedisUtils from "./utils/redis.utils";

class Counter {

    private static instance: Counter;
    startValue: number;
    endValue: number;
    currentValue: number;

    private constructor() {
        this.startValue = 0;
        this.endValue = 0;
        this.currentValue = 0;
        
        this.setStartValue();
    }

    private async setStartValue(): Promise<void> {
        // get from redis
        const count = await RedisUtils.get('counter') ?? 0;
        console.log(`✅ Counter: Set start value to ${this.startValue}`);

        this.startValue = parseInt(count.toString());
        this.endValue = this.startValue + 1000;
        this.currentValue = this.startValue;

        await RedisUtils.set('counter', this.endValue.toString());
        console.log(`✅ Counter: Set end value to ${this.endValue}`);
    }

    public async getNextValue(): Promise<number> {
        this.currentValue++;
        if(this.currentValue >= this.endValue) {
            await this.setStartValue();
        }
        return this.currentValue;
    }
    
    static getInstance(): Counter {
        if(!Counter.instance) {
            Counter.instance = new Counter();
        }
        return Counter.instance;
    }
}


export default Counter;