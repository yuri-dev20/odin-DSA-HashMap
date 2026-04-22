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

        // TODO: create a resize() function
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
