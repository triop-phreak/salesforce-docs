---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a28192256f3ea33a417e07dd979950dbad98be8e90310181abd309cd3341e4e
title: Create Omniscript Name Attribute for Digital Origination for Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_catalogs_products_omniscipt_name_attribute.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_catalogs_products_omniscipt_name_attribute.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f03c3641c657e6c86b7b01a3ed75382a554e1611c2da3cf83dd97b979b7dd1bc
description: Use the OmniScriptName product attribute to configure the loan intake process.
products:
  - Financial Services
release: "264"
---
# Create Omniscript Name Attribute for Digital Origination for Lending

Use the OmniScriptName product attribute to configure the loan intake process.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116996e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116996e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116996e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116996e69 ">To configure Product Catalog Management for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116996e69 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p>OmniStudio Admin</p>
              <p>AND </p>
              <p>Compliant Data Sharing Manager</p>
              <p>AND</p>
              <p>Document Checklist</p>
              <p>AND</p>
              <p>Product Catalog Management Designer</p>
              <p>AND</p>
              <p>Salesforce Pricing Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Design Time User</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116996e69 ">To use Product Catalog Management for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116996e69 ">
              <p>OmniStudio User</p>
              <p>AND </p>
              <p>Rule Engine Runtime</p>
              <p>AND</p>
              <p>Product Catalog Management Viewer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Runtime User</p>
            </td>

          </tr>
        </tbody>
      </table>

Create an attribute that links a product to its Omniscript-based application flow. For example, associate the personal loan product with the Omniscript that guides applicants through the loan application process.

1. From the App Launcher select **Product Catalog Management**, and then click **Attribute Definitions**.
2. From the Attribute Definitions list view, click **New**.
3. In the New Attribute Definition screen, enter these field values:
    
     
    | Field | Value |
    | --- | --- |
    | Name | OmniScriptName |
    | Label | OmniScript Name |
    | API Name | OmniScriptName |
    | Data Type | Text |
    | Default Value | DigitalLending\_DFApplicantIntakeSecured\_English |
    | Description | Stores the name of the Omniscript that launches the applicant intake experience. |
4. Save your changes.

#### See Also

- [_Salesforce Help_: OmniScripts](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_8355.htm&type=5&language=en_US)