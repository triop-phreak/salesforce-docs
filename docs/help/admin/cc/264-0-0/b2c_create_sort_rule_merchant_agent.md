---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74b109a4ccb2559f9bd23a1ddc3ce7fcb7341abad22f2f36f4d57266e7aa246f
title: Create a Sort Rule with the B2C Merchant Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_sort_rule_merchant_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_sort_rule_merchant_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a499e37cd6685c75cefdcf0db405a14028ea5b980a971c03750496d54c03038
description: Use the Merchant Agent to create sorting rules based on sequential data attributes such as price or conversion rate to control how search results are displayed to customers.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Sort Rule with the B2C Merchant Agent

Use the Merchant Agent to create sorting rules based on sequential data attributes such as price or conversion rate to control how search results are displayed to customers.

1. In Business Manager, select **Merchant Tools** | **site** | **Products and Catalogs** | **Visual Merchandising**.
2. Choose one of the following options:
    - Select **Category** and enter the category to modify.
    - Select **Search Term**, and enter a term.
3. In the right-hand panel, click **Curate**.
    
    The Curate page opens.
4. In the **Action** field, select **Sort Category**, and enter a description of the product to boost or bury.
    
    For example, for the category Men's > Clothing > Pants, enter Sort category by monthly conversion rate.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_tip.png)
    
    Tip Pick an attribute for sorting that can be logically placed in ascending or descending order, such as price.
5. Click **Create**.
    
    The rule details appear on the page.
    
    ![Sort rule created by the Merchant Agent](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_merchant_agent_vm_curate_sort_category.png)
6. Review the rule, and if it meets your requirements, click **Apply**.

To see the new rule, go to **Search** | **Sorting Rules**.

![Sorting rules list showing rule created by the Merchant Agent.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_sorting_rules_list.png)