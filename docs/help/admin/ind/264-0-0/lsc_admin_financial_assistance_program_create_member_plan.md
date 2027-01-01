---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2c0298daa8959b09b33c0a991083fe59b410fcacd29fe6e088cd6463670acd9
title: Create a Member Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_create_member_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_member_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9278979d94535d2f9faffc91e0266b0b4fd19296142e3b122316be0f77a203ba
description: Create a member plan record that enrolls a member in a purchaser plan, and set its coverage dates and whether it's the member's primary or secondary plan.
products:
  - Life Sciences
release: "264"
---
# Create a Member Plan

Create a member plan record that enrolls a member in a purchaser plan, and set its coverage dates and whether it's the member's primary or secondary plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93974e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93974e66 ">To create a member plan:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93974e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Member Plans**.
2. Click **New**.
3. Enter a name for the member plan.
4. Enter the start date and the end date of the member plan.
5. Specify whether the plan is primary or secondary.
6. For the status, select Select **Active**.
7. Select the member.
8. For the plan, select the purchaser plan.
9. Save the changes.