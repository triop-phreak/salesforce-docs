---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cfd2b0cb730046166472938affa8a708201aca9bc5c5a6d57e6e1eb9e5f3a3b
title: Update the Customer Community Plus Login Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_experience_cloud_customer_community_plus.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_experience_cloud_customer_community_plus.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 219460fe1c1f4deb1f8058e101caf9ee4190a0127721d3de9c181b4daf45bd54
description: Create and update the object permissions for the Digital Lending Customer Community Plus profile.
products:
  - Financial Services
release: "264"
---
# Update the Customer Community Plus Login Profile

Create and update the object permissions for the Digital Lending Customer Community Plus profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51536e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51536e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51536e69 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51536e69 ">To configure Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51536e69 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51536e69 ">To use Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51536e69 ">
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

Update the object permissions and field access. Use the table as a guide, and update permissions that meet the needs of your business.

1. From Setup, in the Quick Find box, enter Profile, and then click **Profile**.
2. Click **Clone** next to a permission set for Customer Community Plus Login.
3. Enter a label for your permission set, such as Digital Lending for Customer Community Plus Login.
4. Clear the API name field and then tab to the next field, so the API name fills in automatically.
5. (Optional) Change the Description field if desired.
6. Click **Save**.
7. In the Profile list, click the name of the profile, and click **Edit**.
8. In the Administrative Permissions section, select:
    - Context Service Run time user
    - Salesforce Pricing: Run time user
9. In the General User Permissions section, select:
    - Enables consumers and partners to execute OmniScripts, Data Mappers, and FlexCards through a Community or off platform
    - Run Decision Matrices
    - Run Decision Tables
    - Run Expression Sets
    - View Product Catalog via the API for Customer Community User
    - View Product Catalog for Customer Community User
10. In Standard Object Permissions, update the object permissions and save your changes.
    
     
    | Object Label | Permission |
    | --- | --- |
    | Attributes Based Adjustment Rules | Read |
    | Attribute Based Adjustments | Read |
    | Attribute Categories | Read |
    | Attribute Category Attributes | Read |
    | Attribute Definitions | Read |
    | Attribute Picklist Excluded Values | Read |
    | Attribute Picklist Values | Read |
    | Attribute Picklists | Read |
    | Authorization Form Consents | Read, Create, Edit |
    | Authorization Form Data Uses | Read |
    | Authorization Form Texts | Read |
    | Authorization Forms | Read |
    | Calculation Procedures | Read |
    | Calculation Procedure Steps | Read |
    | Calculation Procedure Versions | Read |
    | Catalogs | Read |
    | Categories | Read |
    | Data Use Purposes | Read |
    | Decision Matrices | Read |
    | Decision Matrix Columns | Read |
    | Decision Matrix Column Ranges | Read |
    | Decision Matrix Rows | Read |
    | Decision Matrix Versions | Read |
    | Document Checklist Items | Read, Create, Edit, Delete |
    | Document Generation Processes | Read, Create |
    | Expression Sets | Read |
    | Expression Set Step Relationships | Read |
    | Expression Set Versions | Read |
    | Info Authorization Requests | Read, Create, Edit |
    | Multiparty Information Authorization Request | Read, Create, Edit |
    | Omni Data Transformations | Read |
    | Omni Data Transformation Items | Read |
    | Omni Electronic Signature Templates | Read |
    | Omni Processes | Read |
    | Omni Process Compilations | Read |
    | Omni Process Elements | Read |
    | Omni Process Transient Data | Read |
    | Omni UI Cards | Read |
    | OmniScript Saved Sessions | Read |
    | Party Consents | Read, Create, Edit |
    | Party Identity Verifications | Read, Create, Edit |
    | Party Identify Verification Steps | Read, Create, Edit |
    | Party Incomes | Read, Create, Edit |
    | Party Profiles | Read, Create, Edit |
    | Party Profile Addresses | Read, Create, Edit, Delete |
    | Party Profile Risks | Read, Create, Edit, Delete |
    | Person Employment | Read, Create, Edit, Delete |
    | Price Adjustment Schedules | Read |
    | Price Adjustment Tiers | Read |
    | Products | Read |
    | Product Attribute Definitions | Read |
    | Product Category Disqualifications | Read |
    | Product Category Product | Read |
    | Product Category Qualification | Read |
    | Product Classification | Read |
    | Product Classification Attribute | Read |
    | Product Component Group | Read |
    | Product Component Group Override | Read |
    | Product Disqualification | Read |
    | Product Qualification | Read |
    | Product Selling Model | Read |
    | Product Specification Record Type | Read |
    | Product Specification Type | Read |
    | Product Relationship Types | Read |