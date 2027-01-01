---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de42979ff6bc7eb172064d9bafa1e028df19770fc3a2d64ecd6a0ed4d12da70c
title: Configure Product Fields for the Account Plan P&L Download
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_trade_planning_configure_product_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_configure_product_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42380012026869e94cc27059c52ab1e4ae4f17c4f485d8365983a6b4ed3d1ed1
description: Add Product2 fields, such as product code, as extra columns in the Account Plan P&L grid and CSV download. Configure the fields on the Trade Planning component in Lightning App Builder.
products:
  - Consumer Goods
release: "264"
---
# Configure Product Fields for the Account Plan P&L Download

Add Product2 fields, such as product code, as extra columns in the Account Plan P&L grid and CSV download. Configure the fields on the Trade Planning component in Lightning App Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Unlimited, and Agentforce 1 editions with Consumer Goods Cloud Trade Promotion Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26584e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26584e62 ">Configure the Trade Planning component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26584e62 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

In the CSV download, each field adds a column for each product level. The header combines the product level and the field label, for example, Brand-Consumer Goods Product Code. If the field label can’t be found, the header shows the field name that you entered. If you don’t set the attribute, the download keeps the default product column.

1. Open the Lightning page that hosts the Trade Planning component.
2. Click the gear icon, and then select **Edit Page**.
3. Select the Trade Planning component.
4. In **Account Plan - Product Fields in CSV Download**, enter a JSON array of Product2 field API names.
    
    **Example:** `["Description_1__c","Consumer_Goods_Product_Code__c","GTIN__c"]`
5. Click **Save**, and then click **Activate** to activate the page.

Keep these considerations in mind when configuring product fields:

- Use direct Product2 fields only. A lookup path, such as `MyLookup__r.MyField__c`, or a field that doesn’t exist on Product2 exports a blank column.
- If the value isn’t a valid JSON array of API names, the setting is ignored and the default columns are used.
- The CSV download always includes the product description (`Description_1__c`), and you can’t remove it. The P&L grid shows the description only if you include `Description_1__c` in the array. Add `Description_1__c` as the last entry in the array to keep it as the expandable product column on the grid.
- For fields in the `cgcloud` namespace, omit the namespace prefix. For example, enter `GTIN__c` instead of `cgcloud__GTIN__c`.
- If a user doesn’t have field-level security access to a configured field, that column exports blank.
- The Download button must be enabled on the Trade Planning component (**Account Plan - Enable Download Button**).