---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef169316bb4a77e30ee4be285ae49af1b0f62d0b027d02b34327a953a8df0014
title: Headless Marketing Safety and Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_headless_mktg_safety.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_safety.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ebc72b359649d569963caa769891dfef66d7a8f0e1e3b4877c0758e0b101289
description: Connecting an AI agent to your marketing data can raise questions about privacy, control, and responsibility. Salesforce builds foundational safeguards into headless marketing to make sure that the use of AI in our products is safe and inclusive.
products:
  - Marketing
release: "264"
---
# Headless Marketing Safety and Security

Connecting an AI agent to your marketing data can raise questions about privacy, control, and responsibility. Salesforce builds foundational safeguards into headless marketing to make sure that the use of AI in our products is safe and inclusive.

## Company Policies

Before you connect an AI app to Marketing Cloud, carefully review your company's policies for data handling, security, and AI tool usage. The AI apps that you connect, such as Claude, ChatGPT, and Gemini CLI, are third-party products. Salesforce doesn't support these third-party products.

## Changes That Require Approval

If you ask your agent to complete a task, and that task requires the agent to perform read operations only, the agent doesn't request approval before it retrieves the data.

If your task requires the agent to modify an object or a configuration, the agent requests approval. The agent changes only the items that you authorize. As a good practice, ask the agent to explain what it plans to do before it changes anything. Accept only the proposed changes that you agree are necessary.

## Get Help

If you encounter issues with Marketing Cloud itself, [contact Salesforce Support](https://help.salesforce.com). Support engineers can help diagnose and resolve problems with your assets, campaigns, data, reports, and other components of Marketing Cloud and the Salesforce Platform.

For issues with a third-party AI app, such as Claude, ChatGPT, or Gemini CLI, contact that app's vendor.