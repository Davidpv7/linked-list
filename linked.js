class LinkedList {
    constructor(){
        this.head = null;
    }
        append(value){

            const newNode = new Node(value);

            if(this.head === null){
                this.head = newNode;
                return;
            }

            let current = this.head;

            while(current.next !== null){
                current = current.next;
            }

            current.next = newNode;
        };

        prepend(value){
            const newNode = new Node(value);

            if(this.head === null){
                this.head = newNode;
                return;
            };

            newNode.next = this.head;
            this.head = newNode;
        };

        size(){
            let count = 0;
            let current = this.head;

            while (current !== null) {
                count++;
                current = current.next;
            }

            return count;
        };

        head() {
            return this.head;
        };

        tail() {
            if (this.head === null) return null;

            let current = this.head;
            while (current.next !== null) {
                current = current.next;
            }

            return current;
        };

        at(index) {
            let current = this.head;
            let count = 0;

            while (current !== null) {
                if (count === index) return current;
                current = current.next;
                count++;
            }

            return null;
        };

        pop() {
            if (this.head === null) return;

            if (this.head.next === null) {
                this.head = null;
                return;
            }

            let current = this.head;
            while (current.next.next !== null) {
                current = current.next;
            }

            current.next = null;
        };

        contains(value) {
            let current = this.head;

            while (current !== null) {
                if (current.value === value) return true;
                current = current.next;
            }

            return false;
        };

        findIndex(value) {
            let current = this.head;
            let index = 0;

            while (current !== null) {
                if (current.value === value) return index;
                current = current.next;
                index++;
            }

            return null;
        };

        toString() {
            let current = this.head;
            let str = '';

            while (current !== null) {
                str += `(${current.value}) -> `;
                current = current.next;
            }

            str += 'null';
            return str;
        };

};

class Node {
    constructor(value){
        this.value = value;
        this.next = null;
    };
};

const list = new LinkedList();

list.append('A');
list.append('B');
list.append('C');
list.append('D');

console.log(list.toString());

