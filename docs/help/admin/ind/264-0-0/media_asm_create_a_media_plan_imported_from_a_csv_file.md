---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df2cc31842dca130c96dbceec15f96343f0496fb8350e9690f3045f728bfd534
title: Create a Media Plan with Line Items Imported from a CSV File
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_a_media_plan_imported_from_a_csv_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_a_media_plan_imported_from_a_csv_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd90f33e0824717874917d7eb880f8b74c1e359d951a38d7ee042136555ad1b1
description: In the Configure Media Plan workflow, you can import multiple media plan placements in Advertising Sales Management from a CSV file.
products:
  - Media
release: "264"
---
# Create a Media Plan with Line Items Imported from a CSV File

In the Configure Media Plan workflow, you can import multiple media plan placements in Advertising Sales Management from a CSV file.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note If the isGridPaginationEnabled setting is enabled in the org, you can't create a media plan by importing line items from a .csv file.

1. From the Service Home, navigate to **Accounts**.
2. Go to **Opportunities**.
3. From the list, click the opportunity for which you want to create a media plan.
4. Click **Create Media Plan**.
5. In the Media Plan Details page, enter the required information and click **Next**.
6. From the dropdown list next to **Select a Template**, click **Import Placement**.
7. Click **Sample CSV Template**.
    
    A sample .CSV file downloads. Edit this file to include your required media placements and then save it.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note
    
    Some fields, such as Base Rate and Rating, can't be updated through the CSV file, and must be defined through the product UI.
8. In **Import Placement**, either drop the CSV file with your media placements or click **Upload File** and upload the CSV file with your media placements.
9. Click the edit icon in the cells to enter the required information and configure the placement.
    
    When you've entered all the required configuration information for the placement, a check mark appears in the Configured column.
10. From the quick action menu for each placement, click **Check Availability**.
    
    The Check Availability action verifies whether the placement configuration requirements can be fulfilled. For more information about the Check Availability function and Google Ad Manager integration, see [Google Ad Manager Integration Overview](https://help.salesforce.com/s/articleView?id=ind.media_asm_gam_integration_overview.htm&release=264.0.0&type=5 "Advertising Sales Management with Google Ad Manager involves two integrations: a pre-built orchestration plan, and an integration procedure called Check Availability. Learn more about the integration details and expected integration workflow.").
11. Click **Next**.
12. Click **Apply Discount** to apply a discount on the media plan. Select the checkbox for the type of discount you want to apply, and from the **Percentage** dropdown list, select the discount percentage. Then click **Apply**.
13. In the View Summary page, review the information, and then click **Submit for Approval**.

The quote is created and sent for approval. The quote status is marked as "In Review". Once approved, you're ready to create the insertion order.