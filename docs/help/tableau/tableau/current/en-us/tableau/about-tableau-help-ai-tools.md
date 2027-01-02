---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a17a594fd635f94643ff2f67204a315a62cf2a7ba3f2da76a28a4bae702564f
title: Use Tableau Help with AI Tools
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/tableau/about-tableau-help-ai-tools.md
canonical_url: https://help.tableau.com/current/tableau/en-us/about-tableau-help-ai-tools.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5049366f67b57f6901ba831c940c02aa3f8c37d4ad831ad4b53cc73c9ecb378
description: To provide the best results, AI tools rely on context, including product documentation
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Use Tableau Help with AI Tools

To provide the best results, AI tools rely on context, including product documentation. However, documentation written for humans isn’t necessarily easy for AI tools to consume. Often this content includes navigation, styling, and other markup that wastes tokens.

To make our Tableau help content accessible and consumable by both humans and AI tools, every Tableau help topic now includes a Copy as Markdown menu at the top of the page along with several other options.

These options provide clean, machine-readable versions of all of our Tableau help documentation so you can use AI assistants such as ChatGPT, Claude, or Perplexity without running into formatting errors, missing tables, or broken calculation syntax.

## Why markdown and llms.txt matter for AI

Web pages are built for browsers and contain navigation menus, scripts, and styling that consume extra tokens and can confuse AI tools. Markdown strips away that visual overhead while preserving document structure, including headings, numbered steps, tables, and code or calculation blocks.

Additionally, the llms.txt standard gives AI tools a structured way to read and navigate entire documentation sets rather than guessing which web pages to crawl.

## Page action options

At the top of every help page, you can select from the following options.

**Note**: If you share a URL from View as Markdown, View llms.txt, or View llms-full.txt, ensure your AI assistant has web browsing or link-reading enabled so it can retrieve the content.

<table style="width: 100%;" class="simple-table">
                    <colgroup><col>
                    <col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><strong>AI option</strong>
                            </td>
                            <td><strong>What it does</strong>
                            </td>
                            <td><strong>When to use it</strong>
                            </td>
                        </tr>
                        <tr>
                            <td><span class="uicontrol">Copy as Markdown</span>
                            </td>
                            <td>Copies the entire current topic to your clipboard in Markdown format. Paste it directly into an AI chat prompt.</td>
                            <td>
                                <ul>
                                    <li>
                                        <p>When you want help troubleshooting an error, writing a calculation, or adapting steps to your environment.</p>
                                    </li>
                                    <li>
                                        <p>When asking an AI tool about a specific task, formula, or configuration on the page you are currently viewing.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><span class="uicontrol">View as Markdown</span>
                            </td>
                            <td>
                                <p>Opens the plain-text Markdown version of the current topic in a new tab.</p>
                                <p class="note"><strong>Note</strong>: Share this URL with AI agents or assistants that have web access so they can quickly locate the right Tableau Help topics on their own.</p>
                            </td>
                            <td>
                                <ul>
                                    <li>
                                        <p>To preview what an AI tool sees.</p>
                                    </li>
                                    <li>
                                        <p>To save a local copy of the topic.</p>
                                    </li>
                                    <li>
                                        <p>To copy the direct .md URL to reference in an AI prompt.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><span class="uicontrol">View llms.txt</span>
                            </td>
                            <td>
                                <p>Opens the llms.txt index file in a new tab. This file acts as a map of the documentation set, listing topics with brief descriptions and links to their Markdown files.</p>
                                <p class="note"><strong>Note</strong>: Share this URL with AI agents or assistants that have web access so they can quickly locate the right Tableau Help topics on their own.</p>
                            </td>
                            <td>
                                <ul>
                                    <li>
                                        <p>When asking questions that span multiple Tableau features, deployment steps, or administrative workflows.</p>
                                    </li>
                                    <li>
                                        <p>Give this URL to an AI assistant or autonomous agent so it has a "table of contents" of Tableau Help. Instead of guessing URLs or crawling noisy web pages, the AI uses this map to locate the exact, correct content it needs.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td><span class="uicontrol">View llms-full.txt</span>
                            </td>
                            <td>
                                <p>Opens a single Markdown file that combines the complete text of the documentation set. This is a large file and can take longer for some AI tools to load and process it.</p>
                                <p class="note">Note: Share this URL with AI agents or assistants that have web access so they can quickly locate the right Tableau Help topics on their own.</p>
                            </td>
                            <td>
                                <ul>
                                    <li>
                                        <p>When asking questions that span multiple Tableau features, deployment steps, or administrative workflows without fetching pages one by one.</p>
                                    </li>
                                    <li>
                                        <p>When you want to load broad, multi-topic product context into an AI workspace (such as a custom assistant or research notebook) all at once.</p>
                                    </li>
                                </ul>
                            </td>
                        </tr>
                    </tbody>
                </table>