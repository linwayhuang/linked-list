import { Node } from "./Node.js";

export function LinkedList() {
  let head = null;

  return {
    // Get head node
    getHead() {
      return head;
    },
    // Add node to end
    append(value) {
      const newNode = Node(value);
      if (!head) {
        head = newNode;
        return;
      }
      let current = head;
      while (current.nextNode) {
        current = current.nextNode;
      }
      current.nextNode = newNode;
    },
    // Add node to start
    prepend(value) {
      const newNode = Node(value);
      newNode.nextNode = head;
      head = newNode;
    },
    // Get number of nodes
    size() {
      let count = 0;
      let current = head;
      while (current) {
        count++;
        current = current.nextNode;
      }
      return count;
    },
    // Get last node
    tail() {
      if (!head) return null;
      let current = head;
      while (current.nextNode) {
        current = current.nextNode;
      }
      return current;
    },
    // Get node at index
    at(index) {
      if (index < 0 || !head) return null;
      let current = head;
      let i = 0;
      while (current && i < index) {
        current = current.nextNode;
        i++;
      }
      return current;
    },
    // Remove last node
    pop() {
      if (!head) return null;
      if (!head.nextNode) {
        const value = head.value;
        head = null;
        return value;
      }
      let current = head;
      let prev = null;
      while (current.nextNode) {
        prev = current;
        current = current.nextNode;
      }
      const value = current.value;
      prev.nextNode = null;
      return value;
    },
    // Check if value exists
    contains(value) {
      let current = head;
      while (current) {
        if (current.value === value) return true;
        current = current.nextNode;
      }
      return false;
    },
    // Find index of value
    find(value) {
      let current = head;
      let index = 0;
      while (current) {
        if (current.value === value) return index;
        current = current.nextNode;
        index++;
      }
      return null;
    },
    // Insert node at index
    insertAt(value, index) {
      if (index < 0) return false;
      if (index === 0) {
        this.prepend(value);
        return true;
      }
      const prevNode = this.at(index - 1);
      if (!prevNode) return false;
      const newNode = Node(value);
      newNode.nextNode = prevNode.nextNode;
      prevNode.nextNode = newNode;
      return true;
    },
    // Remove node at index
    removeAt(index) {
      if (index < 0 || !head) return false;
      if (index === 0) {
        head = head.nextNode;
        return true;
      }
      const prevNode = this.at(index - 1);
      if (!prevNode || !prevNode.nextNode) return false;
      prevNode.nextNode = prevNode.nextNode.nextNode;
      return true;
    },
    // String representation
    toString() {
      let result = "";
      let current = head;
      while (current) {
        result += `( ${current.value ?? "null"} ) -> `;
        current = current.nextNode;
      }
      return result + "null";
    }
  };
}