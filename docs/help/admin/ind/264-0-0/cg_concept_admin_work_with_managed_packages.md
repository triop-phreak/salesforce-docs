---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0d32a4a4a2bd176f144bc3a472db42bdbd5ce067f7dc4350ea572d7554287ad
title: Set Up Your Org for the Consumer Goods Cloud Enhanced Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_work_with_managed_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_work_with_managed_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84fde93afcf5b064490fab837860280ea05bbbfdaa3e012b9cf7d24a9c509f52
description: With the Consumer Goods managed package, you can use advanced features of retail execution, such as manage territories, maintain master data, use advanced business process, and use the Consumer Goods offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Set Up Your Org for the Consumer Goods Cloud Enhanced Model

With the Consumer Goods managed package, you can use advanced features of retail execution, such as manage territories, maintain master data, use advanced business process, and use the Consumer Goods offline mobile app.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

To use these advanced features and the Consumer Goods offline mobile app, install these managed package:

- Consumer Goods Cloud Mobile Sync: sync the data between the Consumer Goods offline mobile app and Salesforce.
- Consumer Goods Cloud: Gives access to the Consumer Goods custom objects and fields.

After you install these packages, complete the setup tasks for the Enhanced Model.

- **[Consumer Goods Retail Execution Permission Set Licenses](https://help.salesforce.com/s/articleView?id=ind.cg_licenses.htm&release=264.0.0&type=5)**  
    Permission Set Licenses (PSL) enable users to access the Consumer Goods Cloud features that aren’t included in the users’ licenses. You can assign any number of permission set licenses to a user.
- **[Installing Consumer Goods Cloud Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_managed_packages.htm&release=264.0.0&type=5)**  
    Consumer Goods Cloud deployment comprises two managed packages - Consumer Goods Cloud Mobile Sync and Consumer Goods Cloud. These packages provide capabilities of the offline mobile app as well as online such as advance master data and penny-perfect pricing.
- **[Upgrading Consumer Goods Cloud Managed Packages](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_upgrade_package.htm&release=264.0.0&type=5)**  
    Upgrade the Consumer Goods Cloud managed packages to access the latest features and improvements, ensuring a smooth transition with pre-installation and post-upgrade tasks. Follow the detailed steps to enable necessary settings, deploy metadata, and update user profiles and permission sets, enhancing your retail execution capabilities.
- **[Get Automatic Push Upgrades for Consumer Goods Cloud](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_push_upgrades.htm&release=264.0.0&type=5)**  
    Salesforce automatically updates your Consumer Goods Cloud (CG Cloud) managed packages ‌with push upgrades. Keep your managed packages up to date by receiving the newest version, which includes the latest features, security standards, and issue fixes. Preview and test updates in a sandbox environment before deploying them to your production org.
- **[Master Data Management for Consumer Goods Cloud (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_master_data_management.htm&release=264.0.0&type=5)**  
    Master data is a combination of legacy data and manually entered and maintained new data. Master data is the foundation of business processes and comprises business rules and functions for users, customers, regions, products, and organizational elements. Managing master data ensures consistency and control by providing processes to collect, aggregate, match, consolidate, quality-assure, and distribute data.
- **[Manage Retail Execution Business Process (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_retail_exe_business_process.htm&release=264.0.0&type=5)**  
    Create templates for visits, assortments, orders, and promotions.
- **[Configure Advanced Maps for Enhanced Model](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_retail_sf_advanced_maps.htm&release=264.0.0&type=5)**  
    Set up and configure advanced maps in the Consumer Goods Cloud Enhanced Model for visit planning and route optimization.
- **[Lightning Web Components (LWC) Quick Actions in Consumer Goods Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.retail_lwc_cg_mobile_app_integration_parent.htm&release=264.0.0&type=5)**  
    Access and interact with Salesforce Lightning Web Components (LWCs) directly from the Consumer Goods Cloud (CG Cloud) mobile app in online mode using quick actions. Design customizations for online scenarios easily with LWCs and integrate them with global actions and object-specific quick actions. LWCs appear on the Quick Actions card on all cockpit pages when the mobile app is online.