---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f49bd8cd985f8faf9225a65761e484385a4b0f69414e7ca2d542bd23c5f806a
title: Set Up Agentic Commerce Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_acs_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_acs_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a18ea5e8104076fd269309fe4446d44d1eac04b1316ef5bcb6ece33ec7cba3ba
description: Configure search settings, rules, and sorting options for Agentic Commerce Search for B2C Commerce from Merchant Tools in Business Manager. Confirm searchable attributes, the search index, and a test query.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Up Agentic Commerce Search

Configure search settings, rules, and sorting options for Agentic Commerce Search for B2C Commerce from Merchant Tools in Business Manager. Confirm searchable attributes, the search index, and a test query.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Complete all [prerequisites for Agentic Commerce Search](https://help.salesforce.com/s/articleView?id=cc.b2c_acs_prerequisites.htm&release=264.0.0&type=5 "Confirm that your catalog data, event instrumentation, pricing, and inventory meet requirements for Agentic Commerce Search for B2C Commerce. Incomplete or missing data reduces search relevance and keeps pricing sort options from working correctly."). On a production instance, your Salesforce onboarding engineer builds the model and confirms it before you turn on Agentic Commerce Search.

1. Click App Launcher, then select **Merchant Tools** | **Agentic Commerce Search**.
    
    Alternatively, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Agentic Commerce Search**.
2. From the Site dropdown list, select the site you want to configure.
3. Under **Agentic Commerce Search** in the navigation panel, select **Search Dashboard**.
4. Click **Go to Search Preferences**.
5. Turn on **Enable Agentic Commerce Search**.
    
    Request that your Salesforce onboarding engineers prepare model training and turn on Agentic Commerce Search on your production instance.
    
    This process can take 2–8 weeks. Complete the remaining steps while you wait for the process to finish.
    
    ![The Search Preferences page in Business Manager showing the Enable Agentic Commerce Search toggle in the On position.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_acs_turn_on_acs.png)
6. Click **Next** on each page to advance. The Search Dashboard shows a provisioning confirmation message.
7. Under **Agentic Commerce Search**, click **Searchable Attributes** and confirm that the index includes catalog attributes, such as brand, color, gender, material, and custom filtering attributes. The indexed attributes match shopper queries. If you don't see any attributes, configure them in **Merchant Tools** | **Search** | **Searchable Attributes**. See [Configure Searchable Attributes](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_searchable_attributes.htm&type=5&language=en_US).
8. Check the Search Index page to confirm that the index includes your product catalog.
    
    ![Searchable Attributes page in Business Manager showing the list of indexed catalog attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_acs_search_attributes.png)
9. Run a test search query and confirm that products appear correctly.
10. Dismiss the provisioning completion notification in Merchant Tools.
11. **Optional:** In **Merchant Tools** | **Agentic Commerce Search** | **Search Preferences**, turn on **Show Only Orderable Products** to suppress nonorderable products from search and browse results. By default, nonorderable products appear in results.