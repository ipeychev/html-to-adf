"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertJiraMarkdownToHtml = exports.convertJiraMarkdownToRegularMarkdown = void 0;
const marked_1 = require("marked");
function convertJiraMarkdownToRegularMarkdown(jiraMarkdown) {
    // Replace Jira-specific headers with regular markdown headers
    return jiraMarkdown.replace(/^[ \t]*(\*+)\s+/gm, (match, stars) => {
        return `${Array(stars.length).join('  ')}* `;
    })
        // Ordered lists
        .replace(/^[ \t]*(#+)\s+/gm, (match, nums) => {
        return `${Array(nums.length).join('   ')}1. `;
    })
        // Headers 1-6
        .replace(/^h([0-6])\.(.*)$/gm, (match, level, content) => {
        return Array(parseInt(level, 10) + 1).join('#') + content;
    })
        // Replace Jira-specific bold text
        .replace(/\*(\S[^*]*?\S?)\*/g, (match, text) => {
        return '**' + text + '**';
    })
        // Replace Jira-specific italics
        .replace(/\_(\S[^_]*?\S?)\_/g, (match, text) => {
        return '*' + text + '*';
    })
        // Replace Jira-specific monospace
        .replace(/{{([^}]+?)}}/g, (match, text) => {
        return '`' + text + '`';
    })
        // Replace Jira-specific links
        .replace(/\[(.+?)\|(.+?)\]/g, (match, text, link) => {
        return '[' + text + '](' + link + ')';
    })
        // remove smart links 
        .replace('|smart-link', '')
        // Replace Jira-specific quotes
        .replace(/\{quote\}/g, '> ')
        .replace(/\{quote\}/g, '')
        .replace(/\\\\/, '  \n')
        // Replace Jira-specific color syntax
        .replace(/\{color:(.+?)\}/g, (match, color) => {
        return '';
    })
        .replace(/{noformat}([\s\S]*?){noformat}/g, (match, p1) => {
        return `\`\`\`\n${p1.trim()}\n\`\`\``;
    })
        // Code Block
        .replace(/\{code(:([a-z]+))?([:|]?(title|borderStyle|borderColor|borderWidth|bgColor|titleBGColor)=.+?)*\}([^]*?)\n?\{code\}/gm, '```$2$5\n```');
}
exports.convertJiraMarkdownToRegularMarkdown = convertJiraMarkdownToRegularMarkdown;
function convertJiraMarkdownToHtml(jiraMarkdown) {
    return __awaiter(this, void 0, void 0, function* () {
        const markdown = convertJiraMarkdownToRegularMarkdown(jiraMarkdown);
        return yield (0, marked_1.marked)(markdown);
    });
}
exports.convertJiraMarkdownToHtml = convertJiraMarkdownToHtml;
