---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e18ecc8dc1dadfbbfc825b62445f20bce17ec5d6a3ffedbfd67d6763c54fa80e
title: Initiate the Onboarding Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_initiate_onboarding.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_initiate_onboarding.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b96f99c2c71211e0bd9a3c2adf852fa5e38d94c5a590125630b00570085dd6b7
description: To initiate the onboarding process for applicants, launch the sample Onboarding app, create a lead record for an applicant, and then convert the lead to an opportunity.
products:
  - Financial Services
release: "264"
---
# Initiate the Onboarding Process

To initiate the onboarding process for applicants, launch the sample Onboarding app, create a lead record for an applicant, and then convert the lead to an opportunity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have the <span>Financial Services Cloud</span> enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28429e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28429e66 ">To initiate onboarding:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28429e66 ">Financial Services Cloud Extension OR FSC Sales</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28429e66 ">To convert a lead:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28429e66 ">
              <p>Create and Edit on Leads, Accounts, Contacts</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Convert Leads</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28429e66 ">To relate the converted lead to a new opportunity:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28429e66 ">Create on Opportunities</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28429e66 ">To relate the converted lead to a new opportunity:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28429e66 ">Create on Opportunities</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28429e66 ">To relate the converted lead to an existing opportunity:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28429e66 ">Edit on Opportunities</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28429e66 ">To avoid creating duplicate records when converting leads:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28429e66 ">Require Validation for Converted Leads</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Onboarding**.
2. Click the **Leads** tab.
3. Open the lead record and click **Convert**.
4. In the Account section, create an account for the lead.
    
    If you’re converting a lead who works for an existing account, select the existing account.
5. In the Opportunity section, enter a name for the new opportunity.
    
    If you’re converting a lead to an existing opportunity, select the existing opportunity.
6. Check that the Record Owner and Converted Status are correct.
7. Click **Convert**.

When you convert a lead to an opportunity, the app creates an application form record with the information of the lead record. The application form stores the information of an application submitted for the product.