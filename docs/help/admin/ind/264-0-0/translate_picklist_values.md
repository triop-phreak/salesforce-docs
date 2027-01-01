---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dd70f16cfebb62b348ee5959b04b4a24237574b37c0fceb3a86b58cbea26b68
title: Translate Picklist Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/translate_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.translate_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7eb1ea72d0708f245640b45f499ab6853dcf80bd5a865db96c5ebc5446d7c8cf
description: Manage the translation of picklist values by using the picklist repository to make sure that all languages are covered. The CSV files contain picklist translations and can be used to import the languages that are defined in the sales organization setup.
products:
  - Consumer Goods
release: "264"
---
# Translate Picklist Values

Manage the translation of picklist values by using the picklist repository to make sure that all languages are covered. The CSV files contain picklist translations and can be used to import the languages that are defined in the sales organization setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63231e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63231e63 ">To translate picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63231e63 ">CG Cloud Developer AND Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, select **Static Resources**.
2. Select **RetailLocalization**.
3. Upload CSV files containing picklist translations.
4. Create a combined CSV file with all required languages or update the language fields directly by UPSERT.
5. From the App Launcher, find and select **Mobile App Picklist Mapping**.
    
    ![Localize Display Card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/image_7.png)
6. Select the object. In the example shown here, cgcloud\_\_User\_Setting\_\_c is selected.
7. Update text language 2.
8. Save your changes.
    
    ![Localize Display Card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/image_localize.png)