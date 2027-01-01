---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d19586c2e7da5bb05ab2411434e64169180c0138ff1144942966780f0202897
title: Set Up an Orchestration Plan for Ad Server Integration by Using MuleSoft
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_set_up_an_orchestration_plan_for_ad_server_integration_by_using_mulesoft.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_an_orchestration_plan_for_ad_server_integration_by_using_mulesoft.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a8653ae90f474741e8d7ac2e95f5d3b53a166c5454ec68a07815f60a464542e
description: When the orders are placed in Advertising Sales Management, you need a reliable system to create and update these orders on the Ad Server. Use an Orchestration Plan, which is a structured workflow that automates the creation and update of orders on the Ad Server.
products:
  - Media
release: "264"
---
# Set Up an Orchestration Plan for Ad Server Integration by Using MuleSoft

When the orders are placed in Advertising Sales Management, you need a reliable system to create and update these orders on the Ad Server. Use an Orchestration Plan, which is a structured workflow that automates the creation and update of orders on the Ad Server.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |

1. From the App Launcher, find and select **Orchestration Plan Definitions**.
2. Select the orchestration plan definition for these ad servers:
    
     
    | Ad Server | Orchestration Plan Definitions |
    | --- | --- |
    | Digital Ad Server | AdSales\_Digital\_MuleIntegration |
    | Linear Ad Server | AdSales\_Linear\_MuleIntegration |
3. On the Related tab, select any orchestration item definition from the list.
4. On the Details tab of Orchestration Item Definition page, click the System Interface attribute.
5. On the Details tab of the System Interface page, click the System attribute.
6. On the Details tab of the System page, enter CALLOUT:<ad\_server\_credential\_name> as the URL.
7. Save your changes.
8. From the App Launcher, find and select **Vlocity Product Console**.
9. Under Product Management, next to Product, click the ![Create Product Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/product_create_icon.png) icon.
10. Select the object type, and enter the product name and product code.
11. Save your changes.
12. Return to Vlocity Product Console Dashboard.
13. Under Product Management, next to Product, click the![Search Product Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/product_search_icon.png) icon.
14. Search for your product, and select it.
15. In General Properties, in Parent Class, enter the name of the product that you created.
16. Save your changes.
17. From the App Launcher, find and select **Orchestration Plan Definitions**.
18. Select the orchestration plan definition.
19. On the Related tab, next to Orchestration Scenarios, click **New**.
20. Enter a name for the orchestration scenario.
21. In Product, enter the name of the parent class that you created.
22. Save your changes.

The orchestration plan is linked to this parent class and includes the products associated with the parent class.