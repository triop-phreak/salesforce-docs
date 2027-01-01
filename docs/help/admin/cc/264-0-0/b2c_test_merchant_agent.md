---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c875f127686a4836a55456dbb329514822cb4e037a008eeafcdcda588826439d
title: Test the Merchant Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_test_merchant_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_test_merchant_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f67520babbcb7428dbd1bec6052475cd93ef7f217c0057e6b9dd7ceb9a2e9a1c
description: After completing the B2C Commerce Merchant Agent setup process, test the setup. Use the agent to create a boost rule with a natural-language prompt.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Test the Merchant Agent

After completing the B2C Commerce Merchant Agent setup process, test the setup. Use the agent to create a boost rule with a natural-language prompt.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Make sure Visual Merchandising is enabled for boost and bury rule creation. See [Visual Merchandising in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_visual_merchandising.htm&type=5&language=en_US)

1. Sign in to Business Manager, and go to **Merchant Tools** | **<select a site>** | **Products and Catalogs** | **Visual Merchandising**.
2. Select a category, for example, Womens > Accessories > Shoes.
3. To access the Merchant Agent, select **Curate** in the right-side panel.
4. Enter a prompt for a boost rule, such as, `Boost all brown shoes by 70%`, then click **Create**.
5. Review the rule.
    
    ![Boost rule created by the Merchant Agent](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_merchant_agent_rule_test.png)
    
    If the rule looks correct, you have configured the Merchant Agent correctly and it is ready for use.