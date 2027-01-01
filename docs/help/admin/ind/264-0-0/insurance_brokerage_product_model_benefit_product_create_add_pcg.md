---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69fb0d7e28bbb8f9973b8dd655d7ed18c45fe37f6cbae9aa5a7a4386e8f1e1c7
title: Create and Add Benefit Product to the Product Component Group
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_product_model_benefit_product_create_add_pcg.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_product_model_benefit_product_create_add_pcg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c340af25199f4532c5efdfb96dd97846565c1621b045865dac9f0727c93695cb
description: Create the benefit products for each product classification and then add them to the product component group. For example, create Annual Deductible/ Individual and Annual Deductible/ Family benefit products under Annual Deductible product classification and then add them to the General Plan Information Product Component Group.
products:
  - Insurance
release: "264"
---
# Create and Add Benefit Product to the Product Component Group

Create the benefit products for each product classification and then add them to the product component group. For example, create Annual Deductible/ Individual and Annual Deductible/ Family benefit products under Annual Deductible product classification and then add them to the General Plan Information Product Component Group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Expereince</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d202581e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202581e71 ">To build a product model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202581e71 "><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_user_permissions_for_product_catalog_management.htm&amp;type=5&amp;language=en_US" target="_blank">Product Catalog Management</a></td>

          </tr>
        </tbody>
      </table>

Use the same procedure to create all benefit products and add them to the product component group. For example, to create a Preventive Care benefit product and add it to the Outpatient Services product component group.

1. Create benefit products for Annual Deductible/Individual and Annual Deductible/ Family benefit product:
    1. Click **New** on the Products page, select Benefit, and then click Next.
    2. Enter the benefit product information for Annual Deductible/Individual product and save your changes.
2. Add all benefit products to the product component group:
    1. Open the Medical product record page and click **General Plan Information** in the Product Component Group related list.
    2. Click **Add Products** in the Child Components related list.
    3. Select **Annual Deductible/ Individual** and **Annual Deductible/ Family** and click **Next**.
    4. Enter the sequence for both products and save your changes. For Annual Deductible/ Family to appear on top under General Plan Information, select 1.

In the Structure tab of the Medical product, you’ll see a structure like this at this stage.![Benefit Products Added to the Product Component Group](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/p/product_model_6.png)