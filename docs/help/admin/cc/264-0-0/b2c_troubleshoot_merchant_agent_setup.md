---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bbe59273ae0d89edc5a0d6bd9789f46083251ec6949bb4d88876c675f404da1
title: Troubleshoot Merchant Agent Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_troubleshoot_merchant_agent_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshoot_merchant_agent_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81b1a7bb7bea181f088ca372b1258e6e2fccf2d531f54eb022651944a39410f4
description: If you can't access the B2C Commerce Merchant Agent or create a rule with the agent, review these issues and their solutions.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Troubleshoot Merchant Agent Setup

If you can't access the B2C Commerce Merchant Agent or create a rule with the agent, review these issues and their solutions.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Make sure you completed the prerequisites in [Set Up Merchant Agent for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_merchant_agent_setup.htm&release=264.0.0&type=5 "To use the Merchant Agent with B2C Commerce and the connected Salesforce org, complete the required setup tasks. The instructions assume that you’re a B2C Commerce admin and Salesforce admin responsible for merchandising in your organization."). In particular:

- Verify that you have the **BM\_Agentforce\_Org** permission.
- Confirm that you enabled Agentforce and the B2C Merchant Agent in your primary Salesforce org.
- Check that you connected your B2C Commerce instance to a Salesforce org.
- Review the single sign-on configuration of your Auth Provider, and make sure that it’s active.

If issues persist, contact Salesforce Customer Support.

## Why Does the Merchant Agent Stop Working After a Sandbox Refresh?

If you refresh your Salesforce sandbox org, the org ID changes, and breaks the connection that the B2C Merchant Agent relies on. Before you refresh a sandbox, understand how it can disrupt agent operation.

When your Merchant Agent setup is working, there's an active connection between your B2C Commerce instance and your sandbox org. The Merchant Agent works as expected. After a sandbox org refresh, a broken trust status and connection mappings prevent the Merchant Agent from operating properly.

These symptoms indicate that the Business Manager-to-sandbox org connection is broken.

- In the agent chat window, the Merchant Agent replies that it can't process your request.
- In **Administration** | **Global Preferences** | **Salesforce Connection**, the status is Not Connected, and Business Manager can't load tenant connections.
- Despite an active Salesforce connection, in **Administration** | **Global Preferences** | **Agentforce** | **Identity Synchronization**, you can't log in to Salesforce by using the **Salesforce Org Sign-In URL**.

If any of these issues occur, contact Salesforce Customer Support to restore the connection. After the connection is restored, reconfigure your connection. See [Connect Your B2C Commerce Instance to Salesforce](https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&language=en_US).

#### See Also

- [Set Up Merchant Agent for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_merchant_agent_setup.htm&release=264.0.0&type=5 "To use the Merchant Agent with B2C Commerce and the connected Salesforce org, complete the required setup tasks. The instructions assume that you’re a B2C Commerce admin and Salesforce admin responsible for merchandising in your organization.")
- [Connect Your B2C Commerce Instance to Salesforce](https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&language=en_US)
- [Refresh Your Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_refresh.htm&language=en_US)
- [Troubleshoot Merchant Agent Setup](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshoot_merchant_agent_setup.htm&release=264.0.0&type=5 "If you can't access the B2C Commerce Merchant Agent or create a rule with the agent, review these issues and their solutions.")