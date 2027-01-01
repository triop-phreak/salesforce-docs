---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e729c15f0bf2eb72382112c2b34251a8efc70e0ec5dff4bec540c5b3e2382be
title: Create a Medication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_create_medication.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_medication.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27da800d878bacad4ca4d7d47fe7d8bae7b187f7957ff1b1ea0f637cbf93077a
description: Create a medication record that links a product to a prescription period so it's available to the financial assistance program.
products:
  - Life Sciences
release: "264"
---
# Create a Medication

Create a medication record that links a product to a prescription period so it's available to the financial assistance program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85490e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85490e66 ">To create a medication:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85490e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Medications**.
2. Click **New**.
3. Enter the name and select the product.
4. Enter the end date of the prescription period. This date must be a future date.
5. Save the details.