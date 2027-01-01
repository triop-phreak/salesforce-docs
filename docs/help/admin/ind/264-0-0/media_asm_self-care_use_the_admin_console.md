---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb3c23c6547f1b5035234c8f0a37807155a72b64cfa957ef1ab93f3d3ad1b041
title: Use the Advertising Sales Management Self-Care Admin Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_self-care_use_the_admin_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_self-care_use_the_admin_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2831a7859a0fef4e9709ac984b8e74fbeae3be0017744b3cb634f9f3d93ebb5b
description: Approve account creation and approve media plans in the Self-Care admin console.
products:
  - Media
release: "264"
---
# Use the Advertising Sales Management Self-Care Admin Console

Approve account creation and approve media plans in the Self-Care admin console.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

As an admin, you can perform the following tasks from the Advertising Sales Management Self-Care admin console.

## Approve Account Creation Requests

After your customers create an account from the Advertising Sales Management Self-Care customer portal, a request is raised and is sent to you for approval.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the Advertising Sales Management Self-Care admin console, use the app launcher to navigate to Partner Requests.
    
    This page lists all requests raised when customers create accounts from the Advertising Sales Management Self-Care customer portal.
2. Click the partner name to view more details about the account creation request, along with the KYC documents and Payment Method.
3. Click **Approve**.

## Approve Media Plan Creation and Modification Requests

After your customers create or modify a media plan from the Advertising Sales Management Self-Care customer portal, you receive a request ot approve the media plan.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the Advertising Sales Management Self-Care admin console, use the App Launcher to navigate to **Media Plans**.
    
    This page lists all the requests that have been raised from the Advertising Sales Management Self-Care customer portal for the creation and modification of media plans.
2. Click a media plan name to view the the ad placements, associated order, and other details about the request.
3. Click **Create and Submit Order** to submit the order to the ad server for fulfillment.
    
    To activate the campaign, you must manually associate creatives within Google Ad Manager. Make a note of the order number, because you'll use it to search for the order in Google Ad Manager.
4. In Google Ad Manager, navigate to the order you'd created in this procedure, and add an existing creative association.
5. On the Quote details page in the Advertising Sales Management Self-Care admin console, expand the menu and click **Mark Status as Complete**.

**See Also**

[Google Ad Manager: Add creatives to line items](https://support.google.com/admanager/answer/3187916?hl=en)

## Generate an AdServer Agency ID

When you create an account in Advertising Sales Management Self-Care, you must generate an AdServer Agency ID to complete the orchestration process.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the Advertising Sales Management Self-Care admin console, navigate to **Accounts**.
2. Click the account name for which you want to create an AdServer Agency ID.
3. Under Related, click **New** in Account Ad Servers.
4. Enter the Ad Server Name, select an Agent and Ad Server, and then click **Save**.
5. Under Agency Ad Server, click the name of the new ad server.
6. Click **Generate AdServer Agency ID**.