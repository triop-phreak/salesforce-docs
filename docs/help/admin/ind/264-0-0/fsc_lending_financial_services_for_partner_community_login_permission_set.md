---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc0ef216dc0e46717a4b718500f3c728332fdc8427512990f27912311cc4a742
title: Update the Financial Services For Partner Community Login Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_financial_services_for_partner_community_login_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_financial_services_for_partner_community_login_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ae4acd656bbf7d4d958d4a70ccf902eda98414cb45438e9130e2c6f1843d54c
description: Grant external partners access to digital lending records by customizing the Financial Services for Partner Community Login permission set. Define permissions that let intermediary employees manage onboarding applications, upload documentation, and complete assessment questions.
products:
  - Financial Services
release: "264"
---
# Update the Financial Services For Partner Community Login Permission Set

Grant external partners access to digital lending records by customizing the Financial Services for Partner Community Login permission set. Define permissions that let intermediary employees manage onboarding applications, upload documentation, and complete assessment questions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d290605e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d290605e71 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d290605e71 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d290605e71 ">To configure Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d290605e71 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d290605e71 ">To use Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d290605e71 ">
              <p>Omnistudio User</p>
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

1. From Setup, find and select **Permission Sets**.
2. Click **Clone** next to a permission set for Partner Community Login.
3. Enter a label for your permission set.
    
    Such as Financial Services for Partner Community Login.
4. Clear the API name field and then tab to the next field, so the API name fills in automatically.
5. (Optional) Change the Description field if desired.
6. Click **Save**.
7. In the Permission Sets list, click the name of the permission set you just created to edit it.
8. Click **Object Settings**, and then click **Edit**.
9. Update the object permissions, and then save your changes.
    
    Objects with parent child relationships inherit access from the parent object.
    
    Base Object Permissions for all Intermediary Employees
    
     
    | Object | Access Level |
    | --- | --- |
    | Applicant-Applicant Relations | Read, Write, Edit, Delete, View All Fields |
    | Applicants | Read, Write, Edit, Delete, View All Fields |
    | Application Action Items | Read, Write, Edit, View All Fields |
    | Application Form Products | Read, View All Fields |
    | Application Forms | Read, Edit, View All Fields |
    | Document Checklist Items | Read, Write, Edit, Delete, View All Fields |
    | Party Profiles | Read, Write, Edit, Delete, View All Fields |
    | Party Profile Addresses | Read, Write, Edit, View All Fields |
    | Person Employments | Read, Write, Edit, Delete, View All Fields |
    | Assessment | Read, Write, Edit, View All Fields |
    | Assessment Questions | Read, View All Fields |
    | Assessment Question Version | Read, View All Fields |
    | Assessment Question Response | Read, Write, Edit, View All Fields |
    | Authorization Forms | Read, View All Fields |
    | Authorization Form Consents | Read, Write, View All Fields |
    | Authorization Form Data Uses | Read, View All Fields |
    | Authorization Form Texts | Read, View All Fields |
    | Business Licenses | Read, Write, Edit, View All Fields |
    | Data Use Purposes | Read, View All Fields |
    | Info Authorization Requests | Read, Write, Edit, View All Fields |
    | Multiparty Information Authorization Requests | Read, Write, Edit, View All Fields |
    | Omni Data Transformations | Read, View All Fields |
    | Omni Data Transformation Items | Read, View All Fields |
    | Omni Processes | Read, View All Fields |
    | Omni Process Compilations | Read, View All Fields |
    | Omni Process Elements | Read, View All Fields |
    | Omni Process Transient Data | Read, View All Fields |
    | Omni UI Cards | Read, View All Fields |