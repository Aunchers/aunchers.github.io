// marks markdown tables whose body is only 0/1 (or T/F) as truth tables,
// so the css can centre them, set them in mono, and set off the result column

interface Node {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: Node[];
}

const truthValue = /^(0|1|T|F)$/;

function text(node: Node): string {
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(text).join("");
}

function find(node: Node, tag: string, out: Node[] = []): Node[] {
  for (const child of node.children ?? []) {
    if (child.tagName === tag) out.push(child);
    else find(child, tag, out);
  }
  return out;
}

function addClass(node: Node, name: string) {
  const props = (node.properties ??= {});
  const current = props.className;
  const list = Array.isArray(current)
    ? current
    : typeof current === "string"
      ? current.split(" ")
      : [];
  props.className = [...list, name];
}

function isTruthTable(table: Node) {
  const cells = find(table, "tbody").flatMap((body) => find(body, "td"));
  return (
    cells.length > 0 && cells.every((cell) => truthValue.test(text(cell).trim()))
  );
}

export default function rehypeTruthTables() {
  return (tree: Node) => {
    for (const table of find(tree, "table")) {
      if (!isTruthTable(table)) continue;
      addClass(table, "truth-table");

      // the true values in the last column are the answer, so tag them
      for (const row of find(table, "tr")) {
        const cells = (row.children ?? []).filter(
          (c) => c.tagName === "td" || c.tagName === "th",
        );
        const last = cells[cells.length - 1];
        if (!last) continue;
        addClass(last, "result");
        const value = text(last).trim();
        if (last.tagName === "td" && (value === "1" || value === "T")) {
          addClass(last, "is-true");
        }
      }
    }
  };
}
