"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertADFToHtml = void 0;
// Function to handle escaping of special characters in text
const escapeHtml = (text) => {
    const map = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
    };
    return text.replace(/[&<>"']/g, (char) => map[char]);
};
const processNode = (node, html, nodeText) => {
    var _a, _b;
    if (node.type === "text" && !((_a = node === null || node === void 0 ? void 0 : node.marks) === null || _a === void 0 ? void 0 : _a.length)) {
        html += escapeHtml(node.text);
    }
    else if (node.type === "hardBreak") {
        html += "<br>";
    }
    else if (node.type === "strong" && nodeText) {
        html += `<b>${nodeText}</b>`;
    }
    else if (node.type === "paragraph") {
        html += `<p>${processNodes(node.content)}</p>`;
    }
    else if (node.type === "codeBlock") {
        if (node.attrs && node.attrs.language) {
            html += `<pre class="remark-highlight" data-language="${node.attrs.language}">`;
        }
        else {
            html += "<code>";
        }
        html += processNodes(node.content);
        html += node.attrs && node.attrs.language ? `</pre>` : "</code>";
    }
    else if (node.type === "heading") {
        html += `<h${node.attrs.level}>${processNodes(node.content)}</h${node.attrs.level}>`;
    }
    else if (node.type === "bulletList" || node.type === "orderedList") {
        const listType = node.type === "bulletList" ? "ul" : "ol";
        html += `<${listType}>`;
        html += node.content.map(processNode).join("");
        html += `</${listType}>`;
    }
    else if (node.type === "listItem") {
        html += "<li>" + processNodes(node.content[0]) + "</li>";
    }
    else if (node.type === "blockquote") {
        html += "<blockquote>" + processNodes(node.content[0]) + "</blockquote>";
    }
    else if (node.type === "link") {
        html += `<a href="${node.attrs.href}" title="${node.attrs.title}">`;
        html += processNodes(node.content);
        html += "</a>";
    }
    if ((_b = node === null || node === void 0 ? void 0 : node.marks) === null || _b === void 0 ? void 0 : _b.length) { // Handle nodes with marks
        const innerHtml = processNodes(node.marks, node.text);
        html += innerHtml;
    }
    return html;
};
const processNodes = (nodes, nodeText) => {
    const html = "";
    return nodes.map(node => processNode(node, html, nodeText)).join("");
};
function convertADFToHtml(adf) {
    if (!adf || !adf.content) {
        return "";
    }
    return processNodes(adf.content);
}
exports.convertADFToHtml = convertADFToHtml;
