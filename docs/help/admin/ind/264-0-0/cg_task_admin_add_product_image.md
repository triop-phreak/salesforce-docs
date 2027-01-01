---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa3667bfa70b4906092e6e541a5d7b8bd3652e1115be1eb6dd92ae04fbaff383
title: Add a Product Image for the Consumer Goods Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_product_image.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_product_image.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f44bb7047f5bdb3fd44a4dd0f91b5369aeae5f386820df0f993a655d7e183ca
description: Add an image for a product that is shown for the product in the Consumer Goods Cloud offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Add a Product Image for the Consumer Goods Offline Mobile App

Add an image for a product that is shown for the product in the Consumer Goods Cloud offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100589e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100589e62 ">To add a product image:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100589e62 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure to modify the page layout assignment of the Content Version object. See [Modify Page Layouts](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_change_page_layout.htm&release=264.0.0&type=5 "Change the page layout for the Content Version, Event, User Setting, and Sales Organization objects, and then assign the user customizations to the required user profiles for the Consumer Goods offline mobile app.").

Here're the steps to add an image to a product.

1. From the App Launcher, find and select **Products**.
2. Select a product.
3. In the Files related list, click **Add Files**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note The Add Files field must be added to the Product page layout.
4. Select a file, and then click **Add**.
5. Click the file, click ![Drop down icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_re_user_dropdown_menu.png), and then select **Edit File Details**.
6. In Usage, select **Icon**.
7. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note Similarly, you can add images for the Account, Contacts, and Retail Stores objects. The images are shown in the Consumer Goods Cloud offline mobile app.

#### See Also

- [Salesforce Help: Files in Consumer Goods Cloud](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_files.htm&type=5&language=en_US)