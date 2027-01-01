---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 699fc483d75d97094dce77fd9d23eb75e146cb982e8e5360026d93a648ed3187
title: Create Loan Term Attribute Picklists for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_catalogs_products_loan_term_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_loan_term_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3161435e72dc12173c0f27b1c7a4310a6bf9007e7473da599df716b6f6a3bd64
description: Create loan term attribute picklist values of 12 Months, 24 Months, and 36 Months. A picklist represents all possible values for an attribute when an attribute can have multiple values. Users choose from one of these values when buying a product. You must define picklists before creating picklist attributes.
products:
  - Financial Services
release: "264"
---
# Create Loan Term Attribute Picklists for Digital Origination for Lending

Create loan term attribute picklist values of 12 Months, 24 Months, and 36 Months. A picklist represents all possible values for an attribute when an attribute can have multiple values. Users choose from one of these values when buying a product. You must define picklists before creating picklist attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d136724e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136724e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136724e69 ">
              <p style="margin-bottom:0;" dir="ltr">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136724e69 ">To set up Product Catalog Management features and objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136724e69 ">Product Catalog Management Designer permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d136724e69 ">To view Product Catalog Management features and objects</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d136724e69 ">Product Catalog Management Viewer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher select Product Catalog Management, then click **Attribute Picklists**.
2. On the Attribute Picklists list view page, select **All Attribute Picklists**.
3. Click Loan Term.
4. Click the **Related** tab. On the Attribute Picklist Values section, click **New**.
5. In the New Attribute Picklist Value window, enter the values to create the 12 Months term:
    
     
    | Field | Value |
    | --- | --- |
    | Picklist | LoanTerm |
    | Name | 12 Months |
    | Status | Active |
    | Display Value | 12 Months |
    | Sequence | 1 |
6. Click **Save & New**.
    
     
    | Field | Value |
    | --- | --- |
    | Picklist | LoanTerm |
    | Name | 24 Months |
    | Status | Active |
    | Display Value | 24 Months |
    | Sequence | 1 |
7. Click **Save & New**.
    
     
    | Field | Value |
    | --- | --- |
    | Picklist | LoanTerm |
    | Name | 36 Months |
    | Status | Active |
    | Display Value | 36 Months |
    | Sequence | 1 |
8. Click **Save**.

#### See Also

- [_Salesforce Help_: Picklists](https://help.salesforce.com/s/articleView?id=ind.product_catalog_picklists.htm&type=5&language=en_US)
- [_Salesforce Help_: Create Picklists](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_picklists.htm&type=5&language=en_US)