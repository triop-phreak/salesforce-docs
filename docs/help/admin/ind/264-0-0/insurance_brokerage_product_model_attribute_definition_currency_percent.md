---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d96f7072c9b80238ffdf113e9fe38aff5eca7cd7d467272a2bb72ced1541f7b9
title: Create an Attribute Definition with Currency and Percent Data Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_product_model_attribute_definition_currency_percent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_attribute_definition_currency_percent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d12ec3789cd93e9d604b8788c34e1b011df5b46e830458fafd632475d924333
description: Create an attribute to describe the product properties. Create all attribute definitions that have the data type as currency or percent. For example, Deductible, Copay, and OOP Max have currency as data type and Coinsurance has percent as data type.
products:
  - Insurance
release: "264"
---
# Create an Attribute Definition with Currency and Percent Data Type

Create an attribute to describe the product properties. Create all attribute definitions that have the data type as currency or percent. For example, Deductible, Copay, and OOP Max have currency as data type and Coinsurance has percent as data type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Expereince</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46864e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46864e71 ">To build a product model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46864e71 "><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_user_permissions_for_product_catalog_management.htm&amp;type=5&amp;language=en_US" target="_blank">Product Catalog Management</a></td>

          </tr>
        </tbody>
      </table>

1. Click the dropdown arrow for Product Catalog Management and select **Attribute Definitions**. Then, click **New**.
2. Enter the attribute definition information and save your changes.
    
    In the Data Type field, for attribute definitions with Currency data type, select Currency, and for Percent data type, select Percent. For example, select Currency for Deductible and Percent for Coinsurance.