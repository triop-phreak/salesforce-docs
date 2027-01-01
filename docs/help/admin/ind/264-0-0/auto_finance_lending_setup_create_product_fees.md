---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1f886748aba1b41e8f6a5f9d21bcf8194052c2176b00009818bdc99c7fe3443
title: Add Product Fees for Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_setup_create_product_fees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_product_fees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e384521dcbf7348f0b71a33fb419e9f16de00fe0a986de7a46f56bd280d418c
description: Create fees and relate them to financial products such as vehicle loans and leases. Fees can be of multiple types, such as late payment fees, prepayment penalty, and origination fees. During application intake, a customer or an agent can view the applicable fees on the FAQ tab of a product.
products:
  - Automotive
release: "264"
---
# Add Product Fees for Vehicle and Asset Lending

Create fees and relate them to financial products such as vehicle loans and leases. Fees can be of multiple types, such as late payment fees, prepayment penalty, and origination fees. During application intake, a customer or an agent can view the applicable fees on the FAQ tab of a product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49865e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49865e63 ">To create product fees:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49865e63 ">Product Catalog Management Designer permission set</td>

          </tr>
        </tbody>
      </table>

Make sure your admin has set up picklist values for the Type field on the Product Fee object.

1. From the App Launcher select **Product Catalog Management**, then select **Product Fees**.
2. On the product fees list view page, click **New**.
3. For Frequency, select **One Time** or **Monthly**.
4. Enter an amount.
5. Enter a valid start date and a valid end date.
    
    When a user views the FAQ tab of a product, only the fees that are effective for the current date are displayed. For example, a customer viewing the FAQ tab on August 01, 2024 would only see fees which have a valid start date before August 01, 2024 and a valid end date after August 01, 2024. To create fees that are evergreen, keep the Valid End Date field empty.
6. Select the type of product fees.
7. For Product, select a financial product such as Automotive Loan or Automotive Lease.
8. Save your changes.
9. Repeat the steps to create other types of fees or for different amounts.