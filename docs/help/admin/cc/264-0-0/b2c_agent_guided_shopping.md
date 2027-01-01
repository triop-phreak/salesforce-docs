---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce2f5be1bbcf42733e1542c1c38d23c6919d58f0d66297b774afaf7059359e91
title: Shopper Agent for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_agent_guided_shopping.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_agent_guided_shopping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e21b92b7d38916f023ba304654768319de0e586752b9aa1fb31a77bdd3b5c9fb
description: The Shopper Agent for B2C Commerce provides conversational shopping experiences on your B2C Commerce storefronts.The agent uses Agentic Commerce Search to help shoppers discover products, and the Agentforce Commerce Client to deliver real-time, chat-based conversations between the agent and your shoppers.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Shopper Agent for B2C Commerce

The Shopper Agent for B2C Commerce provides conversational shopping experiences on your B2C Commerce storefronts.The agent uses Agentic Commerce Search to help shoppers discover products, and the Agentforce Commerce Client to deliver real-time, chat-based conversations between the agent and your shoppers.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before you create a Shopper Agent, set up [Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_overview.htm&language=en_US). This feature powers product discovery actions, including search and product questions. Cart and checkout capabilities don't require Agentic Commerce Search.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important To configure Agentic Commerce Search for your site, contact your Commerce Account Executive.

The flowchart is an overview of the setup tasks for the Shopper Agent and Agentforce Commerce Client.

![Flow of B2C Shopper Agent setup tasks](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_shopper_agent_setup_flowchart.png)

- **[B2C Shopper Agent Setup Considerations](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_considerations.htm&release=264.0.0&type=5)**  
    Before setting up a Shopper Agent for B2C Commerce, consider supported functionality, usage, limitations and allowances, limits, and other issues.
- **[Shopper Agent Setup Overview](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_setup_intro.htm&release=264.0.0&type=5)**  
    This flowchart is an overview of the setup tasks for the B2C Shopper Agent.
- **[Configure Opt-Out Keywords in Messaging Channels](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_opt_out_keywords.htm&release=264.0.0&type=5)**  
    By default, enhanced chat channels include the words cancel, stopall, stop, unsubscribe, end, and quit as opt-out keywords. When a shopper sends one of these single-word responses, the agent ends the session and updates the shopper’s opt-out settings. If the shopper starts a new session and sends a message, the agent treats it as a new opt-in.
- **[SFRA Configuration for the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_sfra_cartridge_container.htm&release=264.0.0&type=5)**  
    After you create a B2C Shopper Agent and install the Agentforce Commerce Client, complete the additional configuration necessary for the agent to work with an SFRA storefront.
- **[Escalate Issues from the Shopper Agent to a Representative (Optional)](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_service_escalation.htm&release=264.0.0&type=5)**  
    When a shopper has an issue that the agent can't resolve, the agent can pass the conversation to a service representative. Configure presence statuses, Omni-Channel flows, and the escalation subagent so that the handoff keeps the conversation and its context intact.
- **[FAQ Subagents for the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_faq_subagents.htm&release=264.0.0&type=5)**  
    Set up an FAQ subagent so that the B2C Shopper Agent can answer shoppers’ questions other than product details. The FAQs can provide information such as product care, shipping, returns, and store policies.
- **[Test Your B2C Commerce Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_test_agent.htm&release=264.0.0&type=5)**  
    Test your B2C Shopper Agent to make sure that it's configured correctly before you activate it. In Agentforce Builder, preview a typical shopper interaction, so you can review details of the agent's interactions and processes.
- **[Subagents for the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_subagents_reference.htm&release=264.0.0&type=5)**  
    The subagents assigned to the B2C Shopper Agent define the capabilities of the agent. Each subagent manages one stage of the shopping journey, including product discovery, cart, order confirmation, FAQs, and safety checks.