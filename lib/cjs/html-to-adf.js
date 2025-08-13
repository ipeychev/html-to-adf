"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertHtmlToADF = void 0;
const html_dom_parser_1 = __importDefault(require("html-dom-parser"));
const processNode = (node, marks = []) => {
    let textNodes = [];
    if (node.type === 'text') {
        textNodes.push({
            type: "text",
            text: node.data,
            marks: marks,
        });
    }
    if (node.type === 'tag') {
        if (node.name === "b") {
            marks.push({ type: "strong" });
        }
        else if (node.name === "del") {
            marks.push({ type: "strike" });
        }
        else if (node.name === "em") {
            marks.push({ type: "em" });
        }
        else if (node.name === "u") {
            marks.push({ type: "underline" });
        }
        else if (node.name === "a") {
            marks.push({
                type: "link",
                attrs: {
                    href: node.attributes.href,
                    title: node.text || node.textContent,
                },
            });
        }
        else if (node.name === "br") {
            textNodes.push({ type: "hardBreak" });
        }
    }
    const children = node.children || [];
    if (children.length > 0) {
        children.forEach((childNode) => {
            const childTextNodes = processNode(childNode, marks.slice());
            textNodes = textNodes.concat(childTextNodes);
        });
    }
    return textNodes;
};
function convertHtmlToADF(htmlString) {
    const nodes = (0, html_dom_parser_1.default)(htmlString);
    const adf = {
        version: 1,
        type: "doc",
        content: [],
    };
    nodes.forEach((node) => {
        const textNodes = processNode(node, []);
        if (node.type === 'tag') {
            if (node.name === "p") {
                adf.content.push({
                    type: "paragraph",
                    content: textNodes,
                });
            }
            else if (node.attribs.class && node.attribs.class.includes("remark-highlight")) {
                // Handle code block with remark-highlight class
                adf.content.push({
                    type: "codeBlock",
                    attrs: {},
                    content: [{ type: "text", text: textNodes, marks: [] }],
                });
            }
            else if (node.name === "code" || node.name === 'pre') {
                adf.content.push({
                    type: "codeBlock",
                    attrs: {},
                    content: textNodes,
                });
            }
            else if (node.name.startsWith("h")) {
                const level = parseInt(node.name.substring(1));
                adf.content.push({
                    type: "heading",
                    attrs: {
                        level: level,
                    },
                    content: textNodes,
                });
            }
            else if (node.name === "ul" || node.name === "ol") {
                const listType = node.name === "ul" ? "bulletList" : "orderedList";
                const items = (node.children || []).map((li) => {
                    const liTextNodes = processNode(li, []);
                    return {
                        type: "listItem",
                        content: [{ type: "paragraph", content: liTextNodes }],
                    };
                });
                adf.content.push({
                    type: listType,
                    content: items,
                });
            }
            else if (node.name === "blockquote") {
                const blockquoteTextNodes = (node.children || []).map((blockquoteChildNode) => processNode(blockquoteChildNode, []));
                adf.content.push({
                    type: "blockquote",
                    content: [
                        {
                            type: "paragraph",
                            content: blockquoteTextNodes,
                        },
                    ],
                });
            }
        }
    });
    return adf;
}
exports.convertHtmlToADF = convertHtmlToADF;
