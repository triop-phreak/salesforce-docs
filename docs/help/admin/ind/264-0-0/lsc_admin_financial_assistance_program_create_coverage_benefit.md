---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b053c2feabf0af94c5cdd212945d8bc43d62c9512ac429a3aa7c61feef2d940c
title: Create a Coverage Benefit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_create_coverage_benefit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_coverage_benefit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e9557d22473e5c1907ce8fa8893f6e245208057680436c8316e1586c93ad542
description: Create a coverage benefit record that links a member and their member plan to a care benefit verify request, so the program can track the benefits verified for the member.
products:
  - Life Sciences
release: "264"
---
# Create a Coverage Benefit

Create a coverage benefit record that links a member and their member plan to a care benefit verify request, so the program can track the benefits verified for the member.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d190613e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190613e66 ">To create a coverage benefit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190613e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

If the pharmacy benefits of the prescribed drug are already verified then instead of creating a coverage benefit, you must update the Active field of the existing coverage benefit record to **True**.

Here are the steps to create a coverage benefit.

1. From the App Launcher, find and select **Coverage Benefits**.
2. Click **New**.
3. Enter a name for the coverage benefit.
4. Select the member.
5. Select the member's plan, and then select **Active**.
6. Select a care benefit verify request.
7. Enter other details as needed and save your changes.