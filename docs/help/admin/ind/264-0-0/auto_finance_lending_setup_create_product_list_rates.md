---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c84c3edca6be9f3c19d19012bbb87ec3eca2422b99ec14d30fbb5302fb73b670
title: Add Product List Rates for Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_setup_create_product_list_rates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_product_list_rates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c6685aa281eaaa58ba82c65d62c7ca298e93e96261a161c185192fe75acc2d2
description: Create product list rates and relate them to financial products such as vehicle loans and leases. The list rates are used to calculate the interest rate on a loan or lease.
products:
  - Automotive
release: "264"
---
# Add Product List Rates for Vehicle and Asset Lending

Create product list rates and relate them to financial products such as vehicle loans and leases. The list rates are used to calculate the interest rate on a loan or lease.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102318e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102318e63 ">To create product list rates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102318e63 ">Salesforce Pricing Manager permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher select **Product Catalog Management**, then select **Product List Rates**.
2. On the product list rates list view page, click **New**.
3. For List Rate, enter a number.
    
    List rate is always calculated as a percentage.
4. Enter a valid start date and a valid end date.
    
    When a user starts the application intake process, they can view the interest rate available for a loan or lease. If there are two Product List Rate records with the same validity related to the same product, the lower interest rate is shown to the user.
5. For Product, select a financial product such as Automotive Loan or Automotive Lease.
6. Save your changes.
7. Repeat the steps to create additional list rate records for different amounts.