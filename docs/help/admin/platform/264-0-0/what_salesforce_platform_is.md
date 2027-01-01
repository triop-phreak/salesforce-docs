---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6ae1fabbd4ffad5c9a82f31c6262475dbdedea4db55ef37f36453ea2874a40b
title: Connect an AI Partner to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/what_salesforce_platform_is.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.what_salesforce_platform_is.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3b46e0613c10546e46aec9c75882d5018aca46998c64d3f350530f3eaeab7b0
description: Connect Claude and other AI partners to your org through the Salesforce MCP (Model Context Protocol) Server. AI partners then work directly with your Salesforce data, workflows, and permissions, without custom integration work.
products:
  - Platform
release: "264"
---
# Connect an AI Partner to Salesforce

Connect Claude and other AI partners to your org through the Salesforce MCP (Model Context Protocol) Server. AI partners then work directly with your Salesforce data, workflows, and permissions, without custom integration work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

An AI partner uses the same permission model that Salesforce uses. It sees only the records and fields that the connecting user is authorized to see.

Setup depends on whether the AI partner is in beta or generally available. For both, start on the partner's page in Salesforce Go, which activates the MCP server that the partner uses and creates what the partner needs, such as a permission set. Generally available partners also need you to register them in the Headless Toolkit App. Then finish setup in the AI partner. For the exact steps, see the partner's setup topic.

Starting December 8, 2026, you set up AI partners from Salesforce Go instead of creating an external client app yourself. Connections that your company set up before then keep working. When an AI partner moves from beta to generally available, you set it up again. The partner's setup topic explains how to switch.

To set up an AI partner, see:

- [Set Up Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_up_salesforce_in_claude.htm&release=264.0.0&type=5 "Give your users access to their Salesforce data and skills in Claude. Use Salesforce Go to turn on Salesforce in Claude, register Claude in the Headless Toolkit App, and then add the Salesforce plugin in Claude.")
- [Set Up Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_setup.htm&release=264.0.0&type=5 "Give your teams access to their Salesforce data and skills in ChatGPT. Turn on Salesforce in ChatGPT in Salesforce Go, assign the permission set to ChatGPT users, then turn on the Salesforce plugin in your ChatGPT workspace.")
- [Set Up Salesforce in Microsoft Copilot (Beta)](https://help.salesforce.com/s/articleView?id=platform.m365copilot_setup.htm&release=264.0.0&type=5 "Set up Salesforce in Microsoft Copilot (Beta) so your users can work with Salesforce data and skills in Microsoft 365 Copilot. Turn it on in Salesforce Go, and then add the connector in the Microsoft 365 admin center.")
- [Set Up Salesforce in AWS Quick (Beta)](https://help.salesforce.com/s/articleView?id=platform.awsquick_setup.htm&release=264.0.0&type=5 "Set up Salesforce in AWS Quick (Beta) so your users can work with Salesforce data and skills from inside AWS Quick.")
- [Set Up Salesforce in Grok Bot (Beta)](https://help.salesforce.com/s/articleView?id=platform.grok_setup.htm&release=264.0.0&type=5 "Give your sales team their Salesforce data and skills in Grok Bot. Turn on Salesforce in Grok Bot (Beta) from Salesforce Go, and then connect Grok Bot to Salesforce.")
- [Set Up Salesforce in Google Gemini (Beta)](https://help.salesforce.com/s/articleView?id=platform.gemini_setup.htm&release=264.0.0&type=5 "Give your team their Salesforce data and skills in the Gemini agent. Turn on Salesforce in Google Gemini (Beta) from Salesforce Go, get the consumer key and secret for your Gemini admin, and then connect the Gemini agent to Salesforce.")

For the underlying architecture and tool reference, see [Salesforce MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html).