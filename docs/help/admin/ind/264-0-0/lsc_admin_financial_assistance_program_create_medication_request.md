---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8672c4f479f3a0abdb433b0eeb07df97578a2c914a60717fe9e144a55432d52b
title: Create a Medication Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_create_medication_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_medication_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6445d5ae8a2379d2189dbe07c148047fcf0a8899a4343307cdc4bac7267fd65c
description: Create a medication request for the financial assistance program.
products:
  - Life Sciences
release: "264"
---
# Create a Medication Request

Create a medication request for the financial assistance program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d149750e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149750e66 ">To create a medication request:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149750e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

If the pharmacy benefits of the prescribed drug are verified then instead of creating a medication request, you must update the Prescription Period End field of the existing medication record.

Here are the steps to create a medication request.

1. From the App Launcher, find and select **Medication Requests**.
2. Click **New**.
3. For the status, Select **Active**.
4. Select the medication.
5. Select the patient.
6. Select the end date of the prescription period.
7. Select a medication request type.
8. Save the changes.