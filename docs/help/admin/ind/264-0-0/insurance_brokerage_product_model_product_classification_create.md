---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0ae886319f9c677a67161d6948c606ed21a361d1be4d4718d6fbf496509fe50
title: Create a Product Classification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_product_model_product_classification_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_product_classification_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14c07d18c7071f22bb05901215ca2a0a3e0f9e44f49e47f46b2a5c1023caa0d5
description: Create a product classification across benefit specifications. This way, you can create a single product classification that includes all the attributes you need, and then use that product classification to create multiple benefit specifications.
products:
  - Insurance
release: "264"
---
# Create a Product Classification

Create a product classification across benefit specifications. This way, you can create a single product classification that includes all the attributes you need, and then use that product classification to create multiple benefit specifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Expereince</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d402061e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d402061e71 ">To build a product model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d402061e71 "><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_user_permissions_for_product_catalog_management.htm&amp;type=5&amp;language=en_US" target="_blank">Product Catalog Management</a></td>

          </tr>
        </tbody>
      </table>

Use this procedure to create all product classifications. For example, OOP Limit, Preventive Care, Chiropractic Care, and Rx Mail-order that are listed in the [Plan Benefits Sample Information](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_sample_benefits_information.htm&release=264.0.0&type=5 "Use the plan benefits information to model the medical, dental, and vision coverage products under the Employee Benefits root product.") topic.

1. From the Product Catalog Management Home page, select **Product Classification**, and then click **New**.
2. Enter the required information for Annual Deductible product classification and save your changes.
    
    When entering the product classification details, enter a unique code and make sure you activate the product.