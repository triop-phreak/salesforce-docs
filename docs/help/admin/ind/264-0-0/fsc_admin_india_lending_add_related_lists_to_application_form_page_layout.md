---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd948046b186480df671c20a46801f8e73e8d823e20fd3d6ea59744ef13b2cf5
title: Update Record Page Layouts for Digital Lending—India
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_add_related_lists_to_application_form_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_add_related_lists_to_application_form_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ae17653ea82bece7657e58c278bf2ff2f36b76d779f798032b8a554b0e43144
description: Add related lists and fields to the record page layouts of Application Form, Applicant, Party Profile, and Application Form Product so that your relationship managers, underwriters, and loan officers have the information that they need at their fingertips.
products:
  - Financial Services
release: "264"
---
# Update Record Page Layouts for Digital Lending—India

Add related lists and fields to the record page layouts of Application Form, Applicant, Party Profile, and Application Form Product so that your relationship managers, underwriters, and loan officers have the information that they need at their fingertips.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d232922e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232922e69 ">To create or update record page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232922e69 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Digital Lending India Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Object Manager, use Quick Find to select the object that you want to update.
2. Click **Page Layouts**, and then click **Related Lists**.
3. Add these related lists to the page layouts.
    
    | Object | Related List |
    | --- | --- |
    | Application Form | Assessments, Document Checklist Items, Application Form Evaluations, Information Verifications, Application Form Product Proposals, Application Form Products, Application Form Product Deviations, Application Form History, Payment Mandates, Application Form Terms, Applicants, Approval History. |
    | Party Profile | Assessments, Document Checklist Items, Party Profile Addresses, Person Employments, Party Incomes, Party Expenses, Party Financial Assets, Party Financial Liabilities, Party Identity Verifications, party Screening Summaries, Party Profile Risks, Approval History. |
    | Applicant | Assessments, Application Form Product Deviations, Document Checklist Items, Person Employments, Party Credit Profiles, Party Incomes, Party Expenses, Party Financial Assets, Party Financial Liabilities, Payment Mandates, Approval History. |
    | Application Form Product | Application Form Product Deviations, Application Form Product Fees, Application Form Seller Items, Document Checklist Items. |
4. Add the Primary Identifier and Account fields to the party profile record page layout.
    
    The Primary Identifier field stores the unique identifier for the party and the Account field stores the Account ID that’s associated with the party profile.
5. Save your changes.