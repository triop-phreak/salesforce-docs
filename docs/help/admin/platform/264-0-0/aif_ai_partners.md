---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e569ba337dde73f690676112ebce59e15763c8b1479cf563c77a671f63f30c7f
title: AI Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/aif_ai_partners.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.aif_ai_partners.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79279190f23ffe06d0bff9513564df0cf73e854b7d9f0c364a100dfbabf93feb
description: Work with your Salesforce data from inside AI partner surfaces, such as Claude. Each AI partner connects to your org through the Salesforce MCP (Model Context Protocol) Server and respects your org's existing permissions.
products:
  - Platform
release: "264"
---
# AI Partners

Work with your Salesforce data from inside AI partner surfaces, such as Claude. Each AI partner connects to your org through the Salesforce MCP (Model Context Protocol) Server and respects your org's existing permissions.

## Why Use an AI Partner Surface

You can connect any MCP client to the Salesforce MCP Server and build your own integration. AI partner surfaces build on that same connection and add a ready-to-use experience, so your team can start working with Salesforce data sooner.

- **Skills for each product area**: Salesforce provides packaged skills for the work that each product area supports, such as reviewing deal health, triaging leads, or preparing for upcoming calls. As skills become available for more product areas, each set is developed and validated for its partner surface.
- **Results designed for the surface**: Where the partner surface supports it, skills present results in formats designed for that surface, so answers are easier to read and act on.
- **Less to build and maintain**: You don't write prompts, tool logic, or display code. Salesforce maintains the skills and the plugin that delivers them.
- **The same trust model**: Like any MCP connection, an AI partner sees only the data that the connecting user is authorized to see.

To build your own integration instead, see [Salesforce MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/headless-360-mcp.html) in the Salesforce Developers documentation.

## Available AI Partners

- [Claude (Claudeforce)](https://help.salesforce.com/s/articleView?id=platform.what_is_claudeforce.htm&release=264.0.0&type=5 "Salesforce in Claude brings your Salesforce data and ready-to-use skills into Claude. It's part of Claudeforce, the strategic partnership between Salesforce and Anthropic. Salesforce in Claude connects Claude to your org through a secure Salesforce MCP (Model Context Protocol) server."): Salesforce in Claude brings your Salesforce data and skills into Claude.
- [ChatGPT (ChatGPTforce)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_about.htm&release=264.0.0&type=5 "ChatGPTforce is the strategic partnership between Salesforce and OpenAI. Salesforce in ChatGPT (Beta) brings your Salesforce data and skills into ChatGPT through a secure Salesforce Model Context Protocol (MCP) connection. Sales, marketing, and revenue teams can ask about their CRM data and act on it without leaving ChatGPT."): Salesforce in ChatGPT (Beta) brings your Salesforce data and skills for sales, marketing, and revenue teams into ChatGPT.
- [Microsoft 365 Copilot (Salesforce for Microsoft Copilot)](https://help.salesforce.com/s/articleView?id=platform.what_is_microsoft_copilot.htm&release=264.0.0&type=5 "Salesforce has a strategic partnership with Microsoft to bring Salesforce data and skills to Microsoft 365 Copilot. Salesforce in Microsoft Copilot (Beta), a packaged plugin, connects Copilot to your Salesforce org through a secure Salesforce Model Context Protocol (MCP) connection."): Salesforce in Microsoft Copilot (Beta) brings your Salesforce data and skills into Microsoft 365 Copilot.
- [AWS Quick (Salesforce in AWS Quick)](https://help.salesforce.com/s/articleView?id=platform.awsquick_about.htm&release=264.0.0&type=5 "Salesforce has a strategic partnership with Amazon Web Services (AWS) to bring Salesforce data and skills to AWS Quick. Salesforce in AWS Quick (Beta) connects AWS Quick to your Salesforce org through a secure connection to the Headless 360 MCP server so that your users can work with Salesforce data and skills from inside AWS Quick."): Salesforce in AWS Quick (Beta) brings your Salesforce data and skills for sales teams into AWS Quick.
- [Grok Bot (Salesforce in Grok Bot)](https://help.salesforce.com/s/articleView?id=platform.grok_about.htm&release=264.0.0&type=5 "Salesforce has a strategic partnership with SpaceXSI to bring Salesforce data and skills to Grok Bot. Salesforce in Grok Bot (Beta) connects Grok Bot to your Salesforce org through a secure connection to the Headless 360 MCP server so that your users can work with Salesforce data and skills from inside Grok Bot."): Salesforce in Grok Bot (Beta) brings your Salesforce data and skills into Grok Bot.

## Set Up an AI Partner

You set up each AI partner from its page in Salesforce Go. See [Connect an AI Partner to Salesforce](https://help.salesforce.com/s/articleView?id=platform.what_salesforce_platform_is.htm&release=264.0.0&type=5 "Connect Claude and other AI partners to your org through the Salesforce MCP (Model Context Protocol) Server. AI partners then work directly with your Salesforce data, workflows, and permissions, without custom integration work.").

After that, follow the setup and usage docs for each AI partner.

- **[Connect an AI Partner to Salesforce](https://help.salesforce.com/s/articleView?id=platform.what_salesforce_platform_is.htm&release=264.0.0&type=5)**  
    Connect Claude and other AI partners to your org through the Salesforce MCP (Model Context Protocol) Server. AI partners then work directly with your Salesforce data, workflows, and permissions, without custom integration work.
- **[About Claudeforce](https://help.salesforce.com/s/articleView?id=platform.what_is_claudeforce.htm&release=264.0.0&type=5)**  
    Salesforce in Claude brings your Salesforce data and ready-to-use skills into Claude. It's part of Claudeforce, the strategic partnership between Salesforce and Anthropic. Salesforce in Claude connects Claude to your org through a secure Salesforce MCP (Model Context Protocol) server.
- **[About ChatGPTforce](https://help.salesforce.com/s/articleView?id=platform.chatgpt_about.htm&release=264.0.0&type=5)**  
    ChatGPTforce is the strategic partnership between Salesforce and OpenAI. Salesforce in ChatGPT (Beta) brings your Salesforce data and skills into ChatGPT through a secure Salesforce Model Context Protocol (MCP) connection. Sales, marketing, and revenue teams can ask about their CRM data and act on it without leaving ChatGPT.
- **[About Salesforce in Microsoft Copilot](https://help.salesforce.com/s/articleView?id=platform.what_is_microsoft_copilot.htm&release=264.0.0&type=5)**  
    Salesforce has a strategic partnership with Microsoft to bring Salesforce data and skills to Microsoft 365 Copilot. Salesforce in Microsoft Copilot (Beta), a packaged plugin, connects Copilot to your Salesforce org through a secure Salesforce Model Context Protocol (MCP) connection.
- **[About Salesforce in AWS Quick](https://help.salesforce.com/s/articleView?id=platform.awsquick_about.htm&release=264.0.0&type=5)**  
    Salesforce has a strategic partnership with Amazon Web Services (AWS) to bring Salesforce data and skills to AWS Quick. Salesforce in AWS Quick (Beta) connects AWS Quick to your Salesforce org through a secure connection to the Headless 360 MCP server so that your users can work with Salesforce data and skills from inside AWS Quick.
- **[About Salesforce in Grok Bot](https://help.salesforce.com/s/articleView?id=platform.grok_about.htm&release=264.0.0&type=5)**  
    Salesforce has a strategic partnership with SpaceXSI to bring Salesforce data and skills to Grok Bot. Salesforce in Grok Bot (Beta) connects Grok Bot to your Salesforce org through a secure connection to the Headless 360 MCP server so that your users can work with Salesforce data and skills from inside Grok Bot.
- **[About Salesforce in Google Gemini](https://help.salesforce.com/s/articleView?id=platform.gemini_about.htm&release=264.0.0&type=5)**  
    Salesforce has a strategic partnership with Google to bring Salesforce data and skills to the Gemini agent. Salesforce in Google Gemini (Beta) connects the Gemini agent to your Salesforce org through a secure connection to the Headless 360 MCP server so that your users can work with Salesforce data and skills in the Gemini agent.