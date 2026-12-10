class BrowserHistory {
    /**
     * @constructor
     * @param {string} homepage
     */
    constructor(homepage) {
        this.browser = {
            url: homepage,
            prev: null,
            next: null
        };
        // this.count = 0;
        this.current_page = this.browser;
        this.newest_page = this.browser;
        this.oldest_page = this.browser;
    }

    /**
     * @param {string} url
     * @return {void}
     */
    visit(url) {
        const new_page = {
            url,
            prev: this.current_page,
            next: null
        }

        // this.newest_page.next = new_page;

        if (this.current_page.next) {this.current_page.next.prev = null}
        
        this.current_page.next = new_page;
        this.newest_page = new_page;
        this.current_page = new_page;

        this.print("visit");
    }

    /**
     * @param {number} steps
     * @return {string}
     */
    back(steps) {
        this.print("back");
        while (steps > 0 && this.current_page.prev != null) {
            this.current_page = this.current_page.prev;
            steps -= 1;
        }
        return this.current_page.url;
    }

    /**
     * @param {number} steps
     * @return {string}
     */
    forward(steps) {
        while (steps > 0 && this.current_page.next != null) {
            this.current_page = this.current_page.next;
            steps -= 1;
        }
        return this.current_page.url;
    }

    print(from){
        let temp = this.oldest_page;
        console.log("---------------------");
        console.log(`from: ${from}\n`);
        console.log(`current_page= ${this.current_page?.url}`);
        while (temp != null){
            console.log(temp.url);
            temp = temp.next;
        }
        console.log("---------------------");
    }
}

/**
 * Your BrowserHistory object will be instantiated and called as such:
 * var obj = new BrowserHistory(homepage)
 * obj.visit(url)
 * var param_2 = obj.back(steps)
 * var param_3 = obj.forward(steps)
 */
