---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92f1812621a5fbbb1cce56d5161738b7195a266c524af9555881f69873ea894a
title: Update the Financial Services For Customer Community Plus Login Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_experience_cloud_fsc_customer_community_plus.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_experience_cloud_fsc_customer_community_plus.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bf85341aa6f2cd789ba1942153c761483c375eba1446a830f50a7e5f79b6242
description: Create and update the object permissions for the Digital Lending Financial Services for Customer Community Plus permission set.
products:
  - Financial Services
release: "264"
---
# Update the Financial Services For Customer Community Plus Login Permission Set

Create and update the object permissions for the Digital Lending Financial Services for Customer Community Plus permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132448e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132448e72 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132448e72 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132448e72 ">To configure Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132448e72 ">
              <p>Rule Engine Designer</p>
              <p>AND</p>
              <p>Omnistudio Admin</p>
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132448e72 ">To use Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132448e72 ">
              <p>Omnistudio User</p>
              <p>AND </p>
              <p>Rule Engine Runtime</p>
              <p>AND</p>
              <p>Product Catalog Management
                Viewer</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Pricing Runtime
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

Update the object permissions and field access. Use the table as a guide, and update permissions that meet the needs of your business.

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **Clone** next to a permission set for Customer Community Plus Login.
3. Enter a label for your permission set.
    
    Such as Digital Lending FSC for Customer Community Plus Login.
4. Clear the API name field and then tab to the next field, so the API name fills in automatically.
5. (Optional) Change the Description field if desired.
6. Click **Save**.
7. In the Permission Sets list, click the name of the permission set you just created to edit it.
8. Click **Object Settings**, and then click **Edit**.
9. Update the object permissions, and then save your changes.
    
    Objects with parent child relationship inherit access from the parent object.
    
     
    | Object | Access level |
    | --- | --- |
    | Accounts | Read, Create, Edit |
    | Applicants | Read, Create, Edit, Delete |
    | Application Action Items | Read Edit |
    | Application Form Participants | Inherits Access from Application Form |
    | Application Form Product Fees | Read |
    | Application Form Product Participants | Inherits Access from Application Form Product |
    | Application Form Product Proposals | Read, Create, Edit, Delete |
    | Application Form Products | Read, Create, Edit |
    | Application Forms | Read, Create, Edit |
    | Application Form Seller Items | Read, Create, Edit, Delete |
    | Application Usage Assignments | Read, Create |
    | Authorization Form | Read |
    | Authorization Form Consent | Read, Create, Edit |
    | Authorization Form Data | Read |
    | Authorization Form Text | Read |
    | Data Use Purpose | Read |
    | Index Rates | Read |
    | Info Authorization Request | Read, Create, Edit |
    | Info Auth Request Form | Read, Create, Edit |
    | Multiparty Info Authorization Form | Read, Create, Edit |
    | Party Credit Profiles | Read, Create |
    | Party Profile Participant | Inherits Access from Party Profile |
    | Party Expenses | Read, Create, Edit, Delete |
    | Party Financial Asset Additional Owners | Read, Create, Edit, Delete |
    | Party Financial Asset Liens | Read, Create, Edit, Delete |
    | Party Financial Assets | Read, Create, Edit, Delete |
    | Party Financial Liabilities | Read, Create, Edit, Delete |
    | Party Financial Liability Additional Borrowers | Read, Create, Edit, Delete |
    | Party Incomes | Read, Create, Edit, Delete |
    | Payment Mandates | Read, Create, Edit, Delete |
    | Product Fees | Read |
    | Product List Rates | Read |