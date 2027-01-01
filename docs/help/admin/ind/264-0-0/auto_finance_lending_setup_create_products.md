---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3a95c8049efdadff421f29b7a32388b003fdaa64d27d0c08f9b40455594fec4
title: Create Financial Products for Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_setup_create_products.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_products.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 968f3cbc55e97a65cbcbb96e75dfcf62b48147cfc2a647b73ccc51fdba72f286
description: Model loans and leases for vehicles and assets as products in Automotive Cloud. You can create separate products for vehicle loans, vehicle leases, accessory loans, and accessory leases. When customers apply for a loan or lease, they select a financial product that you’ve set up.
products:
  - Automotive
release: "264"
---
# Create Financial Products for Vehicle and Asset Lending

Model loans and leases for vehicles and assets as products in Automotive Cloud. You can create separate products for vehicle loans, vehicle leases, accessory loans, and accessory leases. When customers apply for a loan or lease, they select a financial product that you’ve set up.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14383e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14383e63 ">To create products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14383e63 ">Product Catalog Management Designer permission set</td>

          </tr>
        </tbody>
      </table>

Make sure your admin has added the Based On field to the Product record page layout.

1. From the App Launcher select **Product Catalog Management**, and then click **Products**.
2. From the product list view page, click **New**.
3. Enter a name and description for the product.
    
    For name, you can enter Automotive Loan.
4. Enter a product code.
5. Select **None** under Product Type.
6. To make the product available for purchase, select **Active**.
7. For the Based On field, select a product classification that this product is based on.
    
    See [Create Product Classifications for Vehicle and Asset Lending](https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_classification.htm&type=5&language=en_US).
8. For Display URL, enter an image URL.
    
    This image is displayed to the customers and agents during the intake process for a loan or lease application.
9. Save your changes.
10. Repeat the steps to create another financial product such as Automotive Lease.