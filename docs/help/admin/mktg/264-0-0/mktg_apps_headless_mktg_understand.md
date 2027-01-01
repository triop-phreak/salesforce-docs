---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72bf76fcc4b72eabc91b5d0e97047f8737071252d2b6d5f492b2c0b395ddaf45
title: Understand Headless Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_headless_mktg_understand.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_headless_mktg_understand.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de9119a01c59627e157eaa7980e387638ba14288ec00eed6c55a3d3f7e5a466e
description: Headless Marketing refers to using an AI agent to interact with the data, workflows, and actions in your Marketing Cloud account. The agent performs actions on your behalf by using APIs and other programmatic interfaces, rather than you interacting with a human-focused user interface—the "head" of the platform.
products:
  - Marketing
release: "264"
---
# Understand Headless Marketing

Headless Marketing refers to using an AI agent to interact with the data, workflows, and actions in your Marketing Cloud account. The agent performs actions on your behalf by using APIs and other programmatic interfaces, rather than you interacting with a human-focused user interface—the "head" of the platform.

As a user of a headless system, you aren't required to write any code or know anything about APIs. Use natural language to describe what you want to do. The agent interprets your request and determines what's needed to implement it. It then runs code in the background to carry out your instructions. You control how agents work with your data and campaigns. Strong guardrails prevent agents from viewing data or performing tasks that you don't want them to. After you submit a request, your agent proposes changes to you and implements them only if you approve.

You can still use the Marketing Cloud user interface to work with your data and campaigns—that's not going away. You can also use headless marketing alongside the user interface, which helps save time and effort by delegating tasks to your AI agent.

## The Headless Marketing Stack

Headless marketing relies on a stack of several independent but interconnected layers: the surface, the agent, and the data layer, which consists of a system of record and a system of context. The power of a headless stack is its flexibility. You can use your preferred service to connect to your preferred agent, which works on top of your own data. This image illustrates the relationship between these layers.

![The headless stack, with data layers on the bottom, the agent above them, and the surface on top](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_apps_central-264-0-0-production-enus/c15e62d2-bda5-4247-9e2b-8b13a2190c58/mktg_apps_central/images/headless-360-stack.png)

As a user of a headless platform, you interact with the surface layer. The surface can be a dedicated AI client, such as ChatGPT, or a communication platform like Slack or Teams. In this layer, you tell the agent what to do, and the agent tells you what it's done.

The next layer is the agent layer. Think of it as the brains of the operation. You use a surface to describe what you want to happen, and the surface sends that information to the agent, which figures out what your request means. It decides which tasks to complete in order to implement your request, and what success looks like. It also determines whether to ask you for more information or find information in other systems. After the agent decides which tasks to complete, it runs them against your marketing platform.

Moving down another layer brings us to the system of record. In a headless marketing system, this layer is your Marketing Cloud account. It contains all the information about your marketing content, campaigns, and analytics. When the agent layer manages data and content, it does so on this layer.

The foundation of the headless stack is the system of context. This bedrock layer holds consolidated customer profiles, segments, and other internal and external data. It also defines the governance rules that apply to AI agents.