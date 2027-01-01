---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f0117eddef6737f35ca51d9b335532f39d7953567f59197e282a7550a6e8a74
title: Troubleshoot Advertising Sales Management Deployment Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_troubleshooting_scenarios_and_workarounds.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_troubleshooting_scenarios_and_workarounds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2e8f440c261b5aabe212124a17c27f433bece4d71588ec971e333c1ae158da8
description: Here are some common troubleshooting scenarios that can occur while deploying Advertising Sales Management to your target org.
products:
  - Media
release: "264"
---
# Troubleshoot Advertising Sales Management Deployment Errors

Here are some common troubleshooting scenarios that can occur while deploying Advertising Sales Management to your target org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Some troubleshooting scenarios listed here relate to earlier versions of Advertising Sales Management.

## FlexPages are not deployed properly

After deploying FlexPages, the Relationship Graph and Vlocity cards story-slds and vdo-lex-acuity-sidebar are missing.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

To resolve this issue, complete the following steps:

1. Export the Relationship Graph from your source org.
2. Use an OmniScript to import the Relationship Graph to your target org.
3. Deploy the following Vlocity cards: story-slds, vdo-lex-acuity-sidebar.
4. Deploy the Account FlexPage.

## After deploying products, there are Object Type dependency issues

After you deploy products from your source org to your target org, you may notice Object Type dependency issues.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

To resolve this issue, complete the following steps:

1. In the source org, remove the ObjectType field value from each product.
2. Deploy the products to your source org.
3. After the products have been deployed, revoke the changes you had made to the ObjectType field for each product in your source org.

## Unable to open the Product Console on the target org

After migrating your Advertising Sales Management components from your source org to your target org, you might see the error "Error:vlocity-1d1--vlocity-cmt.visualforce.com refuse to connect."

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

To resolve this issue, complete the following steps:

1. Go to **Settings** and click **Setup**.
2. In Quick Find, enter and click **Session Settings**.
3. Under the section Clickjack Protection, deselect all the checkboxes.

## Unable to migrate child Object Types

In some cases, you are unable to migrate the child object types from you source org to your target org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

To resolve this issue, complete the following steps:

1. Manually create the Object Types in your target org and assign the necessary attribute to each object type.
2. Assign the Object Type to each product as follows:
    
    | Object Type | Product |
    | --- | --- |
    | Parent Object Type | AdSalesBase |
    | Child Object Type | Ad Digital Banner and Video |
    | Child Object Type | Ad Linear Radio |
    | Child Object Type | Ad Linear Television |
    | Child Object Type | Ad Outdoor |
    | Child Object Type | Ad Print |

## A component error is displayed

In some cases, after you have migrated the Advertising Sales Management components from your source org to your target org, your target org may display the error "Component Error : \[this.template.host.closest is not a function\] markup:// vlocity\_cmt:vplAdsComboBox".

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

To resolve this issue, complete the following steps:

1. Ensure that the Lightning Web Components embedded in the FlexCard are in the order cartobject, osname, and cardstate.
2. Migrate the xom-opv-attribute-config and xom-opv-container layouts for the Orchestration workflow.

## There are issues migrating the Quote Approval process

When trying to migrate the Advertising Sales Management components from your source org to your target org, you might experience issues migrating the Quote Approval process.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

To resolve this issue, complete the following steps:

1. Update the following fields in your workflow.
    
    | Name | Field | Operation | Value |
    | --- | --- | --- | --- |
    | Quote Field update Approved | Quote: Status | Value | Approved |
    | Quote Field Update In Review | Quote: Status | Value | In Review |
    | Quote Field Update Rejected | Quote: Status | Value | Rejected |
2. Create the workflow tasks with the following fields and values.
    
    | Field | Value |
    | --- | --- |
    | Subject | Task assigned by you |
    | Due Date | Quote: Created Date |
    | Priority | High |
    | Status | Not Started |
    | Assigned To | User: Org Developer |
    | Notify Assignee | Not Checked |
    | Type | Quote |
3. Manually create the workflow for email alerts using the following values.
    
    | Email Template Name | Description | Object |
    | --- | --- | --- |
    | Quote Email Template | The email template for when a Quote is approved. | Quote |
    | Quote Email Template | The email template for when a Quote is rejected. | Quote |

## Unable to view the UI after clearing the cache

After you have migrated the custom labels and cleared the cache, if you are unable to view the UI, ensure that each of your custom labels is not marked as a protected component.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. Go to **Settings** and click **Setup**.
2. In Quick Find, search for and click **Custom Labels**.
3. Find the custom label in the list and click **Edit**.
4. Deselect **Protected Components**.
5. Clear your browser cache and refresh the page.