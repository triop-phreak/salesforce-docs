---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55f3f80eb9fbdb637b00a11bde5f3be66bf1f8b26684f811b041a0b29b069a8c
title: Show Additional Product Information in the Hierarchy View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_product_management_display_additional_info_product_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_display_additional_info_product_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7228fb8a22b073451829a786e28ff84aaf5469e63c86f6c28fc66a59e853f9d8
description: Help users to get more context about the products when they work in the hierarchy view. Select standard or custom fields to show in the hierarchy view.
products:
  - Life Sciences
release: "264"
---
# Show Additional Product Information in the Hierarchy View

Help users to get more context about the products when they work in the hierarchy view. Select standard or custom fields to show in the hierarchy view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d212343e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212343e64 ">To create custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212343e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

The product hierarchy view shows only the name of the product by default. However, you can enhance the display by selecting standard or custom fields to show in the hierarchy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note To configure a custom field that shows additional product details, add a text field or formula field on the Life Science Marketable Product object.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Product**, and then select **Product Configuration**.
3. In the Create a Field for Additional Product Details section, click **Go to Object Manager**.
    
    Alternatively, from the Object Manager, go to the Life Science Marketable Product object.
4. To add a custom field, select **New**.
    1. Select **Text** as the field type, and click **Next**. Alternatively, select a formula field that evaluates to text. Select a formula return type and enter the formula.
    2. In Field Name, enter a name of your choice as the API name. For example, enter LSCAdditionalProductDetails.
    3. In Field Label, enter a label of your choice.
    4. Confirm that **Auto add to custom report type** is selected.
    5. Enter the maximum length of the value in the text field.
        
        Alternatively, select a formula field. Select a formula return type and enter the formula.
    6. Click **Next**.
    7. Select the profiles for which you want the custom field to be visible.
        
        Confirm that the checkboxes next to Add Field and Life Science Marketable Product are selected.
    8. Save your changes.
5. Show additional fields in the product hierarchy.
    1. On the Product configuration page, in Life Science Marketable Product Field Name, select the field you want to show.
        
        Select the custom field that you created or any standard field on the Life Science Marketable Product object.
    2. Save your changes.