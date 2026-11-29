class MyLinkedList {
    constructor() {

        this.linkedList = {
            val: null,
            next: null,
            prev: null
        };
        this.head = this.linkedList;
        this.tail = this.linkedList;
        this.length = 1;
    }

    /**
     * @param {number} index
     * @return {ListNode}
     */
    getPrev(index) {
        if (index === 0) return;
        if (index >= this.length) return;

        let count = 0;
        let tempNode = this.head;
        while (tempNode.next != null) {
            if (count === index) {
                return tempNode.prev;
            }
            tempNode = tempNode.next;
            count += 1;
        }
    }

    /**
     * @param {number} index
     * @return {number}
     */
    get(index) {
        if (index < 0 || index >= this.length) return -1;

        let count = 0;
        let tempNode = this.head;
        while(tempNode.next != null) {
            if (count === index) return tempNode.val;
            tempNode = tempNode.next;
            count += 1;
        }

        if (count === index) return tempNode.val;
        
        return -1; 
    }

    /**
     * @param {number} val
     * @return {void}
     */
    addAtHead(val) {
        if (this.head.val === null) {
            this.head.val = val;
            return;
        }

        let newNode = {
            val: val,
            next: null,
            prev: null
        }
        this.head.prev = newNode;
        newNode.next = this.head;
        this.head = newNode;
        this.length += 1;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    addAtTail(val) {
        if (this.tail.val === null) {
            this.tail.val = val;
            return;
        }

        let newNode = {
            val: val,
            next: null,
            prev: this.tail,
        }
        this.tail.next = newNode;
        this.tail = newNode;
        this.length += 1;
    }

    /**
     * @param {number} index
     * @param {number} val
     * @return {void}
     */
    addAtIndex(index, val) {
        if (index > this.length || index < 0) return;
        if (index === 0) return this.addAtHead(val);
        if (index === this.length) return this.addAtTail(val);

        let newNode = {
            val: val,
            next: null,
            prev: null
        };

        let tempNode = this.head;
        let count = 0;
        while (tempNode.next != null) {
            if (count === index-1) {
                let tempNextNode = tempNode.next;
                newNode.prev = tempNode;
                tempNode.next = newNode;
                tempNextNode.prev = newNode;
                newNode.next = tempNextNode;

                this.length += 1;
                return;
            }
            tempNode = tempNode.next;
            count += 1;
        }
    }

    /**
     * @param {number} index
     * @return {void}
     */
    deleteAtIndex(index) {
        // this.print();
        if (index >= this.length || index < 0) return;
        // if (index > this.length) return;

        if (index === 0) {
            this.head = this.head.next;
            this.head.prev = null;
            this.length -= 1;
            return;
        }

        if (index === this.length-1) {
            this.tail = this.tail.prev;
            this.tail.next = null;
            this.length -= 1;
            return;
        }


        let count = 0;
        let tempNode = this.head;
        while (tempNode.next != null) {
            if (count === index) {
                let tempNextNode = tempNode.next;
                let tempPrevNode = tempNode.prev;
                tempNextNode.prev = tempPrevNode;
                tempPrevNode.next = tempNextNode;
                this.length -= 1;
                // console.log(tempNode.val);
                // this.print();
                return;
            }
            tempNode = tempNode.next;
            count += 1;
        } 
    }

    print() {
        let tempNode = this.head;
        while (tempNode.next != null) {
            console.log(`${tempNode.val} ->`);
            tempNode = tempNode.next;
        }
        console.log(`${tempNode.val} ->`);
    }
}
