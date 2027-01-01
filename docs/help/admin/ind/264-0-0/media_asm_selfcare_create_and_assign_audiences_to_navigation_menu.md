---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cfd19e0ea7876d55be8150986b699037588e698fc14e6f0559e304cc551d385
title: Create and Assign Audiences to the Self-Care Portal Navigation Menu
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_selfcare_create_and_assign_audiences_to_navigation_menu.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_selfcare_create_and_assign_audiences_to_navigation_menu.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3da8d752e6c2f2d5b4ffbaf2272c62086a763caf8286071d8072b3043a6b08ff
description: Advertising Sales Management Self-Care uses customized navigation menus. You must assign audiences to the navigation menus in the Digital Experiences Portal Builder to make sure that each user sees the appropriate menu options.
products:
  - Media
release: "264"
---
# Create and Assign Audiences to the Self-Care Portal Navigation Menu

Advertising Sales Management Self-Care uses customized navigation menus. You must assign audiences to the navigation menus in the Digital Experiences Portal Builder to make sure that each user sees the appropriate menu options.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

 
| REQUIRED USER PERMISSIONS |   |
| --- | --- |
| To access Media Cloud advanced features: | MediaCloudPlus Runtime |
| To create, read, update, and delete Flexcards: | Omnistudio Admin |

1. From Setup, in the Quick Find box, enter sites, and click **All Sites**.
2. Under All Sites, click **Builder** next to the Experience Cloud site’s name.
3. Go to Page Structure, and click **Theme Navigation Menu**.
4. Under Personalization, click **Personalize**.
5. On the Assign audiences page, create these audiences.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78585e178">
                  <p style="margin-bottom:0;">Audience Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d78585e184">
                  <p style="margin-bottom:0;">Profile</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Audience Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78585e178 ">
                  <p style="margin-bottom:0;">Advertiser Audience</p>
                </td>

                <td data-label="Profile" class="slds-cell-wrap" style="vertical-align:top;" headers="d78585e184 ">
                  <p style="margin-bottom:0;">Advertiser Partner Community User</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Audience Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d78585e178 ">
                  <p style="margin-bottom:0;">Agent Audience</p>
                </td>

                <td data-label="Profile" class="slds-cell-wrap" style="vertical-align:top;" headers="d78585e184 ">
                  <p style="margin-bottom:0;">Agent Partner Community User</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)
    
    Note
    
    You must assign the audience for each theme navigation menu.