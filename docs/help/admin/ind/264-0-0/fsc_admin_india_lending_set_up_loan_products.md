---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf9cdf0b1a96effad997b7ab3d966254c8290169ac38cf9c0ce58ab9b191f0c1
title: Set Up Loan Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_set_up_loan_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_set_up_loan_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c36ba775b3ef9bf38fa760d2af36697a373d30f38fbb0503f0b28515a7e48f7c
description: Create products for the loan types that you offer to your loan applicants. For example, if you offer personal loan and home loan, create a product record for each loan type.
products:
  - Financial Services
release: "264"
---
# Set Up Loan Products

Create products for the loan types that you offer to your loan applicants. For example, if you offer personal loan and home loan, create a product record for each loan type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65553e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65553e69 ">To activate picklist values.</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65553e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65553e69 ">To set up products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65553e69 ">Create on Product2</td>

          </tr>
        </tbody>
      </table>

1. Add the picklist values.
    
    When you create a product record for a loan type, you must specify the product family that the product belongs to. Add the picklist values for the product family.
    
    1. From the object management settings for products, go to Fields & Relationships.
    2. In the Quick Find box, enter Product Family, and then select **Product Family**.
    3. In the Picklist Values for Product Family section, click **New**.
    4. Add the picklist values.
        
        For example, you can add Home Loan, Personal Loan, Auto Loan Two Wheeler, and Auto Loan Four Wheeler as the picklist values.
    5. Save your changes.
2. Create Products.
    1. From the App Launcher, find and select **Products**.
    2. Click **New** and enter the product details.
        
        For example, for a home loan, enter fixed-rate mortgage as the product name and select **home loan** as the product family.
    3. To activate the product, select **Active**.
    4. To add another product, click **Save & New** or to finish, click **Save**.