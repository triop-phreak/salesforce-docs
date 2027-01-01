---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9634582632f2be02e90f3cb45142fe9261517f87d6a65fe2a078e2ad6b155be4
title: Create a Care Benefit Verify Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_create_cbvr.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_cbvr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87b8ea85540d3567580ea58dea48bf218649a3d92dcc2a5cdb5c1f23bde62332
description: Care Benefit Verify Request represents the request of verification of benefits for the financial assistance program.
products:
  - Life Sciences
release: "264"
---
# Create a Care Benefit Verify Request

Care Benefit Verify Request represents the request of verification of benefits for the financial assistance program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d170233e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170233e66 ">To create a care benefit verify request:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170233e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

If the pharmacy benefits of the prescribed drug are already verified, then instead of creating a care benefit verify request, you must update the status of the existing care benefit verify request record to Completed.

1. From the App Launcher, find and select **Care Benefit Verify Requests.**.
2. Click **New**.
3. Select a member plan.
4. Select the appropriate status.
    
    The date of the request must be a date after the care program start date.
5. In the **Authorized Prescription** field, enter the Medication Request.
6. Save the changes.