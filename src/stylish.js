export default (diff) => {
    const lines = diff.map((node) => {
      switch (node.type) {
        case 'removed':
          return `  - ${node.key}: ${node.value}`;
        case 'added':
          return `  + ${node.key}: ${node.value}`;
        case 'changed':
          return `  - ${node.key}: ${node.oldValue}\n  + ${node.key}: ${node.newValue}`;
        case 'unchanged':
          return `    ${node.key}: ${node.value}`;
        default:
          throw new Error(`Type unknown: ${node.type}`);
      }
    });
  
    return `{\n${lines.join('\n')}\n}`;
  };