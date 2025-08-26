export function Node(value = null, nextNode = null) {
  return {
    get value() {
      return value;
    },
    set value(newValue) {
      value = newValue;
    },
    get nextNode() {
      return nextNode;
    },
    set nextNode(node) {
      nextNode = node;
    }
  };
}