---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c692d1726343c25b05096c8fc85dfcbb1dde128d80e7329e13958f1c504ea14
title: Identify Search Configuration Gaps for Agentic Commerce Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_acs_readiness.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_acs_readiness.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f12d7b5e6e309bef93e586973f5ba1880e2d590638e2fb43c145ba1f6360156
description: A readiness assessment finds gaps where your site's search refinements or sorting rules differ from the reference setup for Agentic Commerce Search for B2C Commerce. Each difference changes what shoppers see in search results, so resolving them first helps you launch with the search experience that you expect. You can still turn on Agentic Commerce Search while findings are open.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Identify Search Configuration Gaps for Agentic Commerce Search

A readiness assessment finds gaps where your site's search refinements or sorting rules differ from the reference setup for Agentic Commerce Search for B2C Commerce. Each difference changes what shoppers see in search results, so resolving them first helps you launch with the search experience that you expect. You can still turn on Agentic Commerce Search while findings are open.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Search** | **Search Preferences**.
2. Under Prepare Data for Agentic Commerce Search, click **Prepare**.
    
    Preparation extracts the catalog data, prices, and inventory. Preparation can take several hours.
3. To check the preparation progress, open the Search Dashboard.
    
    When the assessment finishes, each finding shows its classification and next action.
4. Under Reference readiness assessment, review the findings.
    
    - If the classification is Supported, then the checked rules match the reference.
    - If the classification is Unsupported or Needs review, then complete the next action on the finding, and then click **Run assessment**.
    
    ![The Search Dashboard showing a completed reference readiness assessment, with unsupported refinement findings and the next action for each finding.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_acs_readiness.png)
5. When you're satisfied with the findings, turn on **Enable Agentic Commerce Search**.