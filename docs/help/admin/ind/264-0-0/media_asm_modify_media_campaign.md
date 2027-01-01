---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e86b231ad404f44da6badfe6530c5496c717d07baa7afac66072417c18d74fc
title: Modify a Media Plan Using Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_modify_media_campaign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_modify_media_campaign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6800fbf7c6a766fef3ebe8588b5a0346e4beb635daa379fe41aaa9f60a5e77f8
description: In Advertising Sales Management, you can modify a media plan that is currently running on the ad server by either updating an existing media placement or adding a new media placement.
products:
  - Media
release: "264"
---
# Modify a Media Plan Using Advertising Sales Management

In Advertising Sales Management, you can modify a media plan that is currently running on the ad server by either updating an existing media placement or adding a new media placement.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note

You cannot modify the Ad Space Product type on an existing placement in the media plan, or delete existing media placements from a media plan.

To modify a media plan using Advertising Sales Management:

1. From the Service Home page, navigate to the quote page for the order that you want to modify.
2. Click **Modify Media Plan**. The original quote is cloned to create a new quote.
3. From the new quote record page, click **Configure Media Plan**.
4. Enter the Start date and end date for the media plan, and then click **Next**.
    
    If the start date of the plan is in the past, then the Start Date is no longer editable. You can, however, edit the End Date of the plan. If the start date and the end date are both in the future, then you can edit either or both of the dates. If the Start Date and End Date are both in the past, then the media plan cannot be modified.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note
    
    The dates entered at the media plan level are not reflected in Google Ad Manager. To modify the dates, make the changes at the placement level.
5. Use the edit icon to modify the Quantity, Pricing Model, Ad Space, Ad Space Size, and Priority fields for a particular media placement.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note
    
    Changing the Priority Type automatically updates the **Goal Setting** values in Advertising Sales Management. You can also manually update the **Goal Setting** values from the **Configure** option in the quick action menu for the media placement. This change in the **Goal Setting** values is also reflected in Google Ad Manager after the Modify Plan workflow is complete.
6. From the quick action menu for each placement, click **Check Availability** to ensure that the required quantity is available on the ad server.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note
    
    If you are unable to use the quick action menu to perform the Check Availability action, click **Save and Exit**, then click **Configure Media Plan**, and try to perform the Check Availability action again.
7. If required, you can add more placements to the media plan. See [Create and Submit a Media Plan for Approval](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_and_submit_a_media_plan_for_approval.htm&release=264.0.0&type=5 "Create a media plan to organize your ad sales process in Advertising Sales Management. Submit the media plan quote for approval before generating the order.").
8. Click **Next**.
9. In the View Summary page, review the information, and then click **Submit for Approval**.
10. Create and submit an order.
11. If you have added new placements to the media plan, the media plan remains in Inactive state on Google Ad Manager. You must add the corresponding creatives to the line items in Google Ad Manager before the media plan can be activated. See [Add Creatives to Line Items in Google Ad Manager](https://support.google.com/admanager/answer/3187916?hl=en).