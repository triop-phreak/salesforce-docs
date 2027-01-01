---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d0e8f9cbd5dfcbec767cf986ccc9ba265ecf422f13a2ce1ffa5081eb37ddd0e
title: Define and Update Product Attributes for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_catalogs_products_define_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_define_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfebf7ffcac7281b018266bcb7f2a6acdbcf61e71121be750745406fac0ed5cb
description: Attributes capture the characteristics or properties of products. Define details such as attribute name, label, and data type when creating an attribute. Create Minimum Loan Amount, Maximum Loan Amount, and LoanTerm attributes and update the OmniScript Name attribute.
products:
  - Financial Services
release: "264"
---
# Define and Update Product Attributes for Digital Origination for Lending

Attributes capture the characteristics or properties of products. Define details such as attribute name, label, and data type when creating an attribute. Create Minimum Loan Amount, Maximum Loan Amount, and LoanTerm attributes and update the OmniScript Name attribute.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d207822e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d207822e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d207822e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d207822e69 ">To set up Product Catalog Management features and objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d207822e69 ">Product Catalog Management Designer permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d207822e69 ">To view Product Catalog Management features and objects</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d207822e69 ">Product Catalog Management Viewer</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher select **Product Catalog Management**, and then click **Attribute Definitions**.
2. From the Attribute Definitions list view, click **New**.
3. In the New Attribute Definition screen, enter these field values:
    
     
    | Field | Value |
    | --- | --- |
    | Name | MinLoanAmount |
    | Label | Minimum Loan Amount |
    | API Name | MinLoanAmount |
    | Data Type | Number |
    | Description | Minimum loan amount. |
4. Click **Save & New**.
    
     
    | Field | Value |
    | --- | --- |
    | Name | LoanTerm |
    | Label | Loan Term |
    | API Name | LoanTerm |
    | Data Type | Picklist |
    | Picklist | LoanTerm |
    | Description | Loan term. |
    | Active | Select |
5. Click **Save & New**.
    
     
    | Field | Value |
    | --- | --- |
    | Name | MaxLoanAmount |
    | Label | Maximum Loan Amount |
    | API Name | MaxLoanAmount |
    | Data Type | Number |
    | Description | Maximum loan amount. |
    | Active | Select |
6. Click **Save**.

#### See Also

- [_Salesforce Help_: Dynamic Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dynamic_attributes.htm&type=5&language=en_US)
- [_Salesforce Help_: Create Attributes](https://help.salesforce.com/s/articleView?id=ind.product_catalog_dyn_create_attributes.htm&type=5&language=en_US)