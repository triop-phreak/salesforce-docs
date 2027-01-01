---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63bd03458cba633e75160e7a09b589d60cc5cb91263854b206d746cc04078c9c
title: Shopper Agent Setup Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopper_agent_setup_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_setup_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c686ab28976e9f0fab1c681f43e04a2cb1c23f6d4f2d0bef44fec6e8d2428155
description: This flowchart is an overview of the setup tasks for the B2C Shopper Agent.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Shopper Agent Setup Overview

This flowchart is an overview of the setup tasks for the B2C Shopper Agent.

![Task flow of the Shopper Agent setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_shopper_agent_setup_flowchart.png)

## Agentforce Builder

The Agentforce Studio app is the home of the Agentforce Builder, the central hub to build, test, and monitor your agents. By default, Agentforce Studio is available in the App Launcher to all users in orgs with access to Agentforce.

The Agentforce Builder uses Agent Script for writing instructions and rules. For more information, see [Build Enterprise-Ready Agents with the New Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_intro.htm&language=en_US) and [Agentforce Builder Considerations](https://help.salesforce.com/s/articleView?id=ai.agent_considerations.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Starting the week of July 13, 2026, you can no longer create agents in the legacy Agentforce Builder in Setup. Instead, create an agent by using the Agentforce Builder in Agentforce Studio.

- **[Required Licenses for the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_licences.htm&release=264.0.0&type=5)**  
    Before you turn on the B2C Shopper Agent, enable these required licenses.
- **[Create a SLAS Client to Access Shopper APIs](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_create_private_slas_client.htm&release=264.0.0&type=5)**  
    To give the agent secure access to the Shopper APIs, create a Shopper Login and API Access Service (SLAS) client and secret. The agent uses the SLAS client and secret to obtain a SLAS token for authorized calls to the APIs.
- **[Enable Agentic Commerce Search for the Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_agentic_comm_search_enable.htm&release=264.0.0&type=5)**  
    Agentic Commerce Search is a paid add-on for B2C Commerce that replaces native keyword search with an AI model. Complete Agentic Commerce Search setup before you set up the Shopper Agent.
- **[Create a B2C Shopper Agent Using the Automated Setup](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_run_auto_setup.htm&release=264.0.0&type=5)**  
    Create a Shopper Agent with the automated tool available in Setup. Enter your configuration details on one page, and setup creates the agent.
- **[Agentforce Commerce Client for Messaging](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_commerce_client_container.htm&release=264.0.0&type=5)**  
    The Agentforce Commerce Client is the storefront app that shoppers use to chat with the Shopper Agent. Install the Commerce Client for your B2C Commerce storefront.