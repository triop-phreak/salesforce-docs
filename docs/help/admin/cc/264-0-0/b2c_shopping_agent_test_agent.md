---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7ddef71e927233c3ff00cc3a328012344528feef99384d5f4eb323cf6d21252
title: Test Your B2C Commerce Shopper Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopping_agent_test_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopping_agent_test_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d0015f696140bf0688bfb292543ac731e447ff43ab3b2d1d0db4e74fb9ffc2d
description: Test your B2C Shopper Agent to make sure that it's configured correctly before you activate it. In Agentforce Builder, preview a typical shopper interaction, so you can review details of the agent's interactions and processes.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Test Your B2C Commerce Shopper Agent

Test your B2C Shopper Agent to make sure that it's configured correctly before you activate it. In Agentforce Builder, preview a typical shopper interaction, so you can review details of the agent's interactions and processes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Visual components don’t render in Agentforce Builder. Instead, you see JSON responses. To view the visual components, test the agent from your B2C storefront.

1. To learn about agent testing, see Review [Agentforce Builder Testing](https://help.salesforce.com/s/articleView?id=ai.agent_preview_and_test.htm&language=en_US).
2. Follow the steps in [Test Your Agent in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_test_in_builder.htm&language=en_US).
3. In the chat window, select **Preview**, and enter a shopper request.
    
    The request processes. You can see the result in JSON (1).
4. Review the agent’s actions based on the request.
    
    Look for all green checkmarks (2).
    
    ![B2C Shopper Agent test in Agentforce Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_shopper_agent_test.png)
5. To view the agent activity and how long each task takes, select the Trace tab.
    
    The Variables tab shows the inputs for the various agent actions.
    
    ![Trace details of the Shopper Agent processes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_shopper_agent_trace.png)

#### See Also

- [Agent Testing Strategy](https://help.salesforce.com/s/articleView?id=ai.agent_test_strategy.htm&language=en_US)