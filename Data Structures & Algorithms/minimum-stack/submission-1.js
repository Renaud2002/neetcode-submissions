class MinStack {
    constructor() {
        this.stack = []
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.stack.push(val);
    }

    /**
     * @return {void}
     */
    pop() {
        this.stack.pop();
    }

    /**
     * @return {number}
     */
    top() {
        let item = this.stack.pop();
        this.stack.push(item);
        return item;
    }

    /**
     * @return {number}
     */
    getMin() {
        return Math.min(...this.stack);
    }
}
