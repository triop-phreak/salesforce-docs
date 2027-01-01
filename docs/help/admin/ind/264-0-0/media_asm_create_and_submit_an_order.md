---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81e635c0c3f90a759a56f1291cb846ae86da66f5dbcf316328ef9cc222b34b5e
title: Create and Submit an Ad Sales Order
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_and_submit_an_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_and_submit_an_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 756b657e103cc635c18952377346a44bbe1ecab98bb950fbfe8b8195d9b2a919
description: After your quote is approved and your customer has signed the contract, create an order in Advertising Sales Management to track the ad products they purchased.
products:
  - Media
release: "264"
---
# Create and Submit an Ad Sales Order

After your quote is approved and your customer has signed the contract, create an order in Advertising Sales Management to track the ad products they purchased.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Before You Begin

Make sure you have an approved quote and signed contract from which to create an order. See [Approve Quotes and Generate Contracts](https://help.salesforce.com/s/articleView?id=ind.media_asm_approve_quotes_and_generate_contracts.htm&release=264.0.0&type=5 "When a media plan quote is submitted in Advertising Sales Management, it must be approved before you can submit the order.").

1. Navigate to the Quote for which you want to create and submit an order.
2. Under the **Details** tab of the contract, click the Quote to open it.
3. Click **Create Insertion Order**.
    
    The order is created, and is listed under Orders.
4. Navigate to **Orders**, and then click the order number.
5. Click **Submit Order**.
6. In Google Ad Manager, navigate to the order that you created in this procedure, and add an existing creative association. For more information, see the steps in [this Google Ad Manager Help page](https://support.google.com/admanager/answer/3187916?hl=en).
7. Back in Advertising Sales Management, on the Orchestration Plan page, go to the Details tab and click the **GAM Creative Associations** task.
8. On the Orchestration Item page, click the dropdown arrow, and then select **Complete Item**.