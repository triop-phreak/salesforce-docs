---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b748e419d0993c228d010a7e14491a952485ce67d757930a3b0ab2308546e378
title: Advertising Sales Management Error Message Handling Framework
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_about_message_handling_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_about_message_handling_framework.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edeecf3b8d644a04e529ced9dabdfa7f4b2405e5dfb1758e2df2e48d1bc51cc4
description: The Advertising Sales Management error message handling framework for line items shows messages, such as Success, Failure, or Warning, as the response for all Integration Procedures called from the Lightning web components. These messages appear as toast messages.
products:
  - Media
release: "264"
---
# Advertising Sales Management Error Message Handling Framework

The Advertising Sales Management error message handling framework for line items shows messages, such as Success, Failure, or Warning, as the response for all Integration Procedures called from the Lightning web components. These messages appear as toast messages.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |

Use the error message handling framework to customize the messages and to define whether your message is a Success, Failure, or Warning message.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note For a message to appear, you must configure it in your Advertising Sales Management org.

## Validation Checks and Custom Error Messages for Line Items

You can add validation checks to show custom error messages for line items.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

To extend the pagination response for line items, create a new class or use the existing implementation class. After you add the class, call the class from all the Integration Procedures that include a call to the pagination service. This screenshot shows an Integration Procedure setup to include DaypartData for the extension service.

![DaypartData Sample Integration Procedure](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/resources/images/daypartdata_sample_integration_procedure.png)

The Integration Procedures vary based on the operation to be carried out. For example, in the Radio media type, modify these integration procedures.

- Add: sfiAdsRadioAddPlacement
- Update: sfiAdsUpdateRadioLineItems
- Clone: sfiAdsRadioClonePlacement
- Configure flow: sfiAdsGetMediaPlanPlacements

To make sure that the grid consistently shows data for these custom fields, you must apply these changes consistently across all Integration Procedures where the pagination service is invoked.

Because validation logic is integrated with the GET call in the specified class, you don't need to clear the error message until you want to persist the error message to a field.

## Persist an Error Message on a Line Item

In the Advertising Sales Management grid, you ‌can retain and persist an error message linked to a specific line item. You can show this error message in the pagination service based on the item’s state, rather than inspecting all line items individually every time.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

When you retain and persist an error message on the grid, it also checks if the entire cart has any error messages, beyond the messages that are visible on the current page.

1. From Setup, click **Object Manager**.
2. Click **Ad Quote Line** from the list.
3. Click **Field & Relationships**.
4. Create a custom field (Messages) with a Text Area (Long) data type.
5. From Settings, click **Developer Console**.
6. Create a custom Apex class that contains validation checks.
7. Add this custom class to the integration procedure associated with operations that need checks such as Add, Update, Clone, or Configure flow.
8. When you receive the message for population, apply this message to the newly added custom field on the Ad Quote Line.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note If you don't see an error message after the validation checks, update this field to null.
9. In the pagination response, populate the adQlidToErrorMap map and incorporate it into the attributeMessages node.

The custom error messages persist and appear next to the corresponding line items in the grid.