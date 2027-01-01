---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65aafa876e15dbc97e781f41a3406d011de53647c69603328167af9736eec5be
title: Save Media Placement Line Items as a Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_save_media_placement_line_items_as_a_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_save_media_placement_line_items_as_a_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87bb40200c607975a698f2ff8ce4d1bc51028eaa11300ab647d5d84acd0f9606
description: From the Create Media Plan workflow, you can save the media placements as a template. Use the saved template to import media placements for subsequent media plans.
products:
  - Media
release: "264"
---
# Save Media Placement Line Items as a Template

From the Create Media Plan workflow, you can save the media placements as a template. Use the saved template to import media placements for subsequent media plans.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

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
6. To manually add placements for digital ads, ensure that you are on the **Digital** tab.
7. Click the edit icon in the cells to enter the required information and configure the placement.
8. From the quick action menu for each placement, click **Check Availability**.
    
    The Check Availability action verifies whether the placement configuration requirements can be fulfilled. For more information about the Check Availability function and Google Ad Manager integration, see [Google Ad Manager Integration Overview](https://help.salesforce.com/s/articleView?id=ind.media_asm_gam_integration_overview.htm&release=264.0.0&type=5 "Advertising Sales Management with Google Ad Manager involves two integrations: a pre-built orchestration plan, and an integration procedure called Check Availability. Learn more about the integration details and expected integration workflow."). If the requested quantity of a media placement is not available on the ad server, you won't be able to proceed with creating your media plan.
9. Click **Add Placement** to add another placement.
10. To manually add placements for linear (TV) ads, navigate to the **Linear** tab. You can create your linear placements in two ways: channel-led and program-led.
11. Use the **Deal Type** toggle to create Channel Led or Program Led deal types.
12. Use the edit icon in the cells to enter the required information and configure the placements.
13. Click **Add Placement** to add and configure a new placement.
14. Click **Next**.
15. Review the digital and linear media placement line items, and click **Save as Template**.
16. Enter a name and description for the template, and click **Submit**.
    
    A toast message appears indicating that the process has been initiated. You’ll receive an email once the template is saved.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note To change the toast message, update the **Message** key in the **ResponseActionSaveTemp** step of the **sfiAds-QLIAddPlacementForTemplate** integration procedure.
    
    To update the email address, update the **emailToNotify** key in the **IPCreateQuoteQLIAdplacements** step of the **sfiAds-CreateMediaPlanTemplate** integration procedure.