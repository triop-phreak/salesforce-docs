---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 338c2f2d892e3d9d5e6e9671c5b5c949828cb956ddbe6ac821f8b70cb34e885d
title: Update the Partner Community Login Profiles for Financial Intermediaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_partner_community_login_profiles_for_financial_intermediaries.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_partner_community_login_profiles_for_financial_intermediaries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 396607eea90ff1c1644048cc6319e997451adcc7f8d5b147ab43b6fb788d7353
description: Establish a security foundation for intermediaries by configuring the Partner Community Login profile for financial intermediaries. Grant permissions, such as Discovery Framework and Omnistudio, to let intermediary employees use guided Omniscripts for registration and loan intake. Align profile settings with object functionality to let intermediaries manage business processes in your Experience Cloud site.
products:
  - Financial Services
release: "264"
---
# Update the Partner Community Login Profiles for Financial Intermediaries

Establish a security foundation for intermediaries by configuring the Partner Community Login profile for financial intermediaries. Grant permissions, such as Discovery Framework and Omnistudio, to let intermediary employees use guided Omniscripts for registration and loan intake. Align profile settings with object functionality to let intermediaries manage business processes in your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d261784e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d261784e71 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d261784e71 ">Digital Lending permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d261784e71 ">To configure Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d261784e71 ">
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
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d261784e71 ">To use Experience Cloud for Digital Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d261784e71 ">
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

Update the object permissions and field access. Create and update the object permissions for the Financial Intermediaries Partner Community profile for Intermediary Firm and Employees.

1. From Setup, find and select **Profile**.
2. Click **Clone** next to a permission set for Partner Community Login.
3. If your community license is Partner Community, then select Partner Community User as the user profile. If your community license is Partner Community Plus, then select Partner Community Plus User as the user profile.
4. Enter a label for your permission set, such as Financial Intermediaries for Partner Community Login.
5. Clear the API name field and then tab to the next field, so the API name fills in automatically.
6. (Optional) Change the Description field if desired.
7. Click Save.
8. In the Profile list, click the name of the profile, and click Edit.
9. In the General User Permissions section, select:
    
    - Access Application Form-Related Functionality
    - Discovery Framework Platform User
    - Enables consumers and partners to run Omniscripts, Data Mappers, and Flexcards through a community or off platform
    - Digital Lending User
    - Identity Verification and Screening User
    - User license to access IntelligentDocumentAutomation in Financial Services Cloud.
    - User license to access the Document Checklist features.
    - Run Decision Tables
    - Run Expression Sets

Create profiles for Intermediary Admin, Intermediary Employee Limited Access, Intermediary Relation Management Limited Access, Loan Originator, and Loan Processor and assign the relevant user permissions.