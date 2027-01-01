---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 692533c1d25e87ccf9ab373ff8f86b24518aff1dec878e4d60754bd84a1ea111
title: Enable Context Awareness in the B2C Shopper Agent for SFRA Storefronts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopper_agent_enable_context_awareness.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_enable_context_awareness.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da1b47cacf8c289f30ca66b6b122d87d7c1c174459c600f299b27ad75d9dee5b
description: Enable context awareness in your Storefront Reference Architecture (SFRA) storefront so that the B2C Shopper Agent can use the product detail page or search results page to provide faster, more relevant answers.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Enable Context Awareness in the B2C Shopper Agent for SFRA Storefronts

Enable context awareness in your Storefront Reference Architecture (SFRA) storefront so that the B2C Shopper Agent can use the product detail page or search results page to provide faster, more relevant answers.

- Install and deploy the `plugin_commerce_client` cartridge version `1.5.0` or later. See [Install the Agentforce Commerce Client on SFRA](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/install-on-sfra.html).
- Set up the Shopper Agent. See [Shopper Agent Setup Overview](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_setup_intro.htm&release=264.0.0&type=5 "This flowchart is an overview of the setup tasks for the B2C Shopper Agent.") and [SFRA Configuration for the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_sfra_cartridge_container.htm&release=264.0.0&type=5 "After you create a B2C Shopper Agent and install the Agentforce Commerce Client, complete the additional configuration necessary for the agent to work with an SFRA storefront.").
- Set up the Agentforce Commerce Client. See [Agentforce Commerce Client for Messaging](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_commerce_client_container.htm&release=264.0.0&type=5 "The Agentforce Commerce Client is the storefront app that shoppers use to chat with the Shopper Agent. Install the Commerce Client for your B2C Commerce storefront.").

1. If your cartridge is earlier than version `1.5.0`, download the latest release from [GitHub](https://github.com/SalesforceCommerceCloud/plugin_commerce_client/releases) and upload it to your instance. The cartridge path stays as `plugin_commerce_client:app_storefront_base`.
2. To enable context awareness for the Shopper Agent, either create a new Shopper Agent or create a new version of your existing Shopper Agent.
    
    If you create a new Shopper Agent, AgentScript is configured for you. See [Create an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_create.htm&type=5&language=en_US) or [Create a New Version of an Agent](https://help.salesforce.com/s/articleView?id=ai.agent_versions_draft.htm&type=5&language=en_US).
3. If you create a new version of your existing Shopper Agent, in AgentScript:
    1. Add the `commerce_agent_context` external object variable.
        
        ![Add the commerce\_agent\_context external object variable in AgentScript](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_context_awareness_variables.png)
    2. Add these entries to the `variables.response_guidance` list.
        
        ```
        "For informational questions about the product on the shopper's current product detail page, respond with Markdown and a <suggestions> block only. Do not include a <product_tile>, even if you fetched its details or named it in the answer.",
        ```
        
        ```
        "Use product details to ground those answers. Reserve <product_tile> for explicit requests to choose options or buy in chat, or when introducing a different product; keep normal product discovery cards elsewhere.",
        ```
        
        ![Add the variables.response\_guidance entries in AgentScript](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_context_awareness_response_guidance.png)
    3. Publish and activate the new agent version.
4. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Site Preferences** | **Site Custom Preferences**.
    1. Click **CommerceClient**.
    2. In the Commerce Client Configuration (JSON) field, keep your existing `cc_scrt2Url`, `cc_orgId`, and `cc_esDeveloperName` settings. Then add or update these settings, separating each setting with a comma.
        
        - `cc_cdnVersion`: Set to `1.53.0` or later. If you leave this setting empty, the Agentforce Commerce Client uses the cartridge’s default version.
        - `cc_capabilitiesVersion`: Set to `66`.
        - `cc_enablePageContext`: Set to `true`.
        
        ![Configure the Commerce Client in Business Manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_context_awareness_commerce_client.png)
    3. Save your changes.
5. To verify the configuration, open the Shopper Agent on your storefront and confirm that the agent’s responses reflect the current page in each of these cases.
    
    - A product detail page
    - Navigation from one product detail page to another
    - Leaving a product detail page
    - A search results page with only a search term
    - A search results page with refinements and a price range
    - A category page with no search term, which sends no context

#### See Also

- [Required Licenses for the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_licences.htm&release=264.0.0&type=5 "Before you turn on the B2C Shopper Agent, enable these required licenses.")
- [Context Awareness in the B2C Shopper Agent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_context_awareness.htm&release=264.0.0&type=5 "The B2C Shopper Agent uses context awareness to answer follow-up questions for the page that a shopper is viewing. For example, when a shopper views a product and asks, “What can you tell me about this product?”, the agent knows which product the shopper is referring to.")