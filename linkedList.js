class Node {
    constructor(key, value, next = null) {
        this.key = key;
        this.value = value;
        this.next = next;
    }
}

export class LinkedList {
    constructor() {
        this.head = null;
    }

    append(key, value) {
        if (!this.head) {
            this.head = new Node(key, value);
            return;
        }

        let curr = this.head;
        while(curr.next) {
            curr = curr.next;
        }

        curr.next = new Node(key, value);
    }

    find(key) {
        let curr = this.head;

        while(curr) {
            if (curr.key === key) return curr;
            curr = curr.next;
        }

        return null;
    }

    remove(key) {
        if (!this.head) return false;

        if (this.head.key === key) {
            this.head = this.head.next;
            return true;
        }

        let curr = this.head;

        while (curr.next) {
            if (curr.next.key === key) {
                curr.next = curr.next.next;
                return true;
            }
        
            curr = curr.next;
        }

        return false;
    }

    entries() {
        const result = [];
        let curr = this.head;

        while(curr) {
            result.push([curr.key, curr, curr.value]);
            curr = curr.next;
        }

        return result;
    }
}