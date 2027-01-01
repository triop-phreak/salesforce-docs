---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ee74ede53d85649bbe7fd3063ca78123310082475a4d09412128615857f0aa4
title: Create a Media Plan Using Line Items Imported from a Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_a_media_plan_imported_from_a_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_a_media_plan_imported_from_a_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a29b8164302352408a7e2cdea6a94b49b210fb5c2632d1bbaaa642d418a7646
description: Learn how to import ad placements in Advertising Sales Management from a previously saved template.
products:
  - Media
release: "264"
---
# Create a Media Plan Using Line Items Imported from a Template

Learn how to import ad placements in Advertising Sales Management from a previously saved template.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Before You Begin

[Save Media Placement Line Items as a Template](https://help.salesforce.com/s/articleView?id=ind.media_asm_save_media_placement_line_items_as_a_template.htm&release=264.0.0&type=5 "From the Create Media Plan workflow, you can save the media placements as a template. Use the saved template to import media placements for subsequent media plans.")

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |

1. From the Service Home, navigate to **Accounts**.
2. Go to **Opportunities**.
3. From the list, click the opportunity for which you want to create a media plan.
4. Click **Create Media Plan**.
5. In the Media Plan Details page, enter the required information and click **Next**.
6. Click **Select a Template**.
7. Select the template from which you want to load the media placements, and then click **Submit**.
    
    A toast message appears indicating that the process has been initiated. You’ll receive an email once the template is imported.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note To change the toast message, update the **Message** key in the **ResponseActionSelectTemp** step of the **sfiAds-QLIAddPlacementForTemplate** integration procedure.
    
    To update the email address, update the **emailToNotify** key in the **IPCreateQuoteQLIAdplacements** step of the **sfiAds-CreateMediaPlanTemplate** integration procedure.
8. To refresh the grid, click **Save and Exit**, and reopen the media plan.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note To refresh the grid without the Save and Exit option, see [Update Quote Context ID on Browser Refresh in Create Media Plan](https://help.salesforce.com/s/articleView?id=ind.media_asm_update_quote_context_id_on_browser_refresh_in_create_media_plan.htm&release=264.0.0&type=5 "In the Create Media Plan flow, when you enter the details on the Add & Configure Media Placement page and click Next, a quote is created and you’re directed to a page to configure the line items on the Grid. However, if the browser page is refreshed during line item configuration, you’re prompted to create another quote because the context ID still refers to the opportunity instead of the quote. Create a custom Lightning web component and add it to the Flexcard, so that the browser URL references the context ID of the quote.").
    
    The configured line items from the template load on the Add & Configure Placements page. For Linear ad placements, you must manually specify the Customer Day Part and the Bonus Ad Time (optional).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note
    
    You can manually add media placement line items to your media plan either before or after you import line items from a template.
9. Click the edit icon in the cells to enter the required information and configure the placement.
10. From the quick action menu for each placement, click **Check Availability**.
    
    The Check Availability action verifies whether the placement configuration requirements can be fulfilled. For more information about the Check Availability function and Google Ad Manager integration, see [Google Ad Manager Integration Overview](https://help.salesforce.com/s/articleView?id=ind.media_asm_gam_integration_overview.htm&release=264.0.0&type=5 "Advertising Sales Management with Google Ad Manager involves two integrations: a pre-built orchestration plan, and an integration procedure called Check Availability. Learn more about the integration details and expected integration workflow.").
11. Click **Next**.
12. (Optional) Click **Apply Discount** to apply a discount on the media plan. Select the checkbox for the type of discount you want to apply, and from the **Percentage** drop down list, select the discount percentage. Then click **Apply**.
13. In the View Summary page, review the information, and then click **Submit for Approval**.

The quote is created and sent for approval. The quote status is marked as "In Review". After approval, you're ready to create the insertion order.