---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d6a7273de0db7270b9a70f570e4fda036ba77c7bf11390b3fb0701f1ae14989
title: Align Messages with or Exclude Messages from Territories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_product_management_align_exclude_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_align_exclude_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca4632d66e5c3771d5f82d20e5edb5674c7e92005456d2d6f570b47e1ed1cfe7
description: To help users quickly and efficiently deliver key messages to healthcare providers, assign product messages to the territories that are aligned with a product.
products:
  - Life Sciences
release: "264"
---
# Align Messages with or Exclude Messages from Territories

To help users quickly and efficiently deliver key messages to healthcare providers, assign product messages to the territories that are aligned with a product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108679e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108679e66 ">To align or remove messages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108679e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Message exclusion is available only for the lowest level of territories.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Product**, and then select **Product Alignment**.
3. Find a product by using the search field, or click the arrow next to Product Hierarchy, and then select the product.
    
    The associated territory hierarchy appears.
4. Select a territory assigned to the product.
    
    The list of product messages associated with the product appears.
5. Select a message to align it with a territory.
    
    If the message is shared with a parent territory, its child territories also inherit the message.
    
    If a message isn't activated, it appears in the product-territory alignment window but it remains unavailable.
6. Deselect a message to remove it from a territory.
    
    You can remove a message from specific child territories, while keeping it assigned to the parent territory or to the other child territories of the parent.