---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9504889f28733b8a75b6e5e0228c2984cc9b5d88addc98ab4785ec5c928ccf2
title: Assign Lightning Pages in Your Target Org for Advertising Sales Management Winter '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migrate_assign_lightning_pages_in_your_target_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_assign_lightning_pages_in_your_target_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7585fd22117f960d1a0c45157b70ac9432edb812cd1f33957c69052cd1ab5c5
description: A Lightning record page is a collection of several components within a single web page. You must manually assign the correct Lightning page to the Media Channel, Opportunity, Quote, and Contract objects to make sure that each object has its unique record page and to fully leverage the features of Advertising Sales Management.
products:
  - Media
release: "264"
---
# Assign Lightning Pages in Your Target Org for Advertising Sales Management Winter '24

A Lightning record page is a collection of several components within a single web page. You must manually assign the correct Lightning page to the Media Channel, Opportunity, Quote, and Contract objects to make sure that each object has its unique record page and to fully leverage the features of Advertising Sales Management.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |

1. From the App Launcher, find and select the object to assign a Lightning page.
2. Click any record from the list.
3. Go to **Settings**, and click **Edit Page**.
4. In the bar at the top of the page, click **Pages**, and then click **Open Page**.
5. Select the Lightning page layout, and click **Open**.
    
    This table shows the Lightning page to be set for each object.
    
     
    | Object | Lightning Page |
    | --- | --- |
    | Media Channel | Media Channel Record Page |
    | Opportunities | Media Campaign Record Page |
    | Quotes | Media Plan (Vlocity Media Ad Sales) |
    | Contracts | Insertion Order Contracts Record Page |
6. Save your changes.
7. Click **Activation**.
    
    See [Activate Lightning Experience Record pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&type=5&language=en_US).