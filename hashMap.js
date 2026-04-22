import { LinkedList } from "./linkedList.js";

class HashMap {
    constructor() {
        this.capacity = 16;
        this.loadFactor = 0.75;
        // This basically says create an array and fill it (null) so map() can iterate over each index
        this.buckets = new Array(this.capacity).fill(null).map(() => new LinkedList());
    }

    hash(key) {
        let hashCode = 0;
        const primeNumber = 31;

        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
            hashCode %= this.capacity;
        }

        return hashCode;
    }

    set(key, value) {
        const index = this.hash(key);
        const bucket = this.buckets[index];

        const node = bucket.find(key);

        if (node) {
            node.value = value;

        } else {
            bucket.append(key, value);
        }

        if (this.length() / this.capacity > this.loadFactor) {
            this.resize()
        };
    }

    get(key) {
        const index = this.hash(key);
        const node = this.buckets[index].find(key);

        return node ? node.value : null;
    }

    has(key) {
        return this.get(key) !== null;
    }

    remove(key) {
        const index = this.hash(key);
        return this.buckets[index].remove(key);
    }


    length() {
        let total = 0;

        for (let bucket of this.buckets) {
            total += bucket.entries().length;
        }

        return total;
    }

    clear() {
        this.buckets = new Array(this.capacity)
                       .fill(null)
                       .map(() => new LinkedList());
    }

    keys() {
        const result = [];

        for (let bucket of this.buckets) {
            for (let [key] of bucket.entries()) {
                result.push(key);
            }
        }

        return result;
    }

    values() {
        const result = [];

        for (let bucket of this.buckets) {
            for (let [, value] of bucket.entries()){
                result.push(value);
            }
        }

        return result;
    }

    entries() {
        const result = [];

        for (let bucket of this.buckets) {
            for (let entry of bucket.entries()) {
                result.push(entry);
            }
        }

        return result;
    }

    resize() {
        const oldBuckets = this.buckets;

        this.capacity *= 2;
        this.buckets = new Array(this.capacity)
                       .fill(null)
                       .map(() => new LinkedList());

        for (let bucket of oldBuckets) {

            for (let [key, value] of bucket.entries()) {
                const index = this.hash(key);
                this.buckets[index].append(key, value);
            }

        }
    }
}

const test = new HashMap();

test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');