---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a46c27430e2628bc85099729eea03be442ae60acdd4fdfc8336901b7f81e987
title: Create Suppliers and Contracts in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_create_suppliers_and_contracts_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_create_suppliers_and_contracts_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d0e7ae419645eb2eb4694af2a19c1dccac70490a8b501764836545202688067
description: Supplier recovery specialists at original equipment manufacturers can capture details about the suppliers and their products by creating supplier and supplier product records. Create contract records to capture recovery terms for the parts procured from the supplier.
products:
  - Automotive
release: "264"
---
# Create Suppliers and Contracts in Automotive Cloud

Supplier recovery specialists at original equipment manufacturers can capture details about the suppliers and their products by creating supplier and supplier product records. Create contract records to capture recovery terms for the parts procured from the supplier.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26887e63">User Permission Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26887e63 ">To create Supplier records:</td>

            <td class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d26887e63 ">Create, Edit access on Supplier, Supplier Product, Contract and Sales
              Contract Line</td>

          </tr>
          <tr class="">
            <td data-label="User Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26887e63 ">To create Supplier Product records:</td>

          </tr>
          <tr class="">
            <td data-label="User Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26887e63 ">To create Contract records:</td>

          </tr>
          <tr class="">
            <td data-label="User Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26887e63 ">To create Sales Contract Line records:</td>

          </tr>
        </tbody>
      </table>

1. Create a supplier record.
    
    See [Create Suppliers in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_create_suppliers.htm&release=264.0.0&type=5 "Capture key information about vendor and supplier accounts that supply raw materials or product components to your company. You can also capture information about third-party vendors that provide utilities and services, such as electricity, heating and ventilation, and transportation.").
2. Create a supplier product record.
    1. From the App Launcher, find and select **Supplier Products**.
    2. Click **New** and fill details such as the name of the supplier product, the supplier name, and the product name.
    3. Save your changes.
3. Create a contract record.
    1. From the App Launcher, find and select **Contracts**.
    2. Click **New** and fill details such as the account name, the contract status, and the contract duration.
    3. Save your changes.
4. Create a sales contract line record.
    1. From the App Launcher, find and select **Sales Contract Lines**.
    2. Click **New**.
    3. Enter a name for the sales contract line.
    4. Search for and select the contract as well as the product associated with the sales contract line.
    5. Enter the quantity of products.
    6. Enter the unit price of the sales contract line.
        
        The unit price is used to compute the claimed amount for the causal part in a supplier recovery claim.
        
        Claimed Amount = Quantity of Causal Parts x Unit Price in Sales Contract Line
    7. Select the status for the sales contract line.
    8. Specify the expense recovery type.
        
        If only the price of the parts is covered, select **Part Expense**. If labor and other expenses are covered, select **Total Expense**.
    9. Select **Part Return Required** to specify whether the defective part must be returned to the supplier.
    10. Save your changes.