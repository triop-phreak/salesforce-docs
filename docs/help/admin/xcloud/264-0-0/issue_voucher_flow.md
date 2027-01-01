---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e447d75897449a2c22c84f5508e65b8e8bd7265384e433bc8a702b2892ca846
title: Use the Issue a Voucher Template Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/issue_voucher_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.issue_voucher_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6c65b43ad5e7f97db38956d89b0126e6ffd9e4c680c8d9e55c4f804206b028f
description: Use this template flow to issue a voucher to eligible members.
products:
  - Loyalty Management
release: "264"
---
# Use the Issue a Voucher Template Flow

Use this template flow to issue a voucher to eligible members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d68894e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d68894e66 ">To use the template flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d68894e66 ">Loyalty Management</td>

          </tr>
        </tbody>
      </table>

After this flow issues a voucher, it updates the member benefit record with the voucher details, including the issued voucher’s ID and the name of the voucher definition. For example, when a member upgrades from the Gold to the Platinum tier, a 10% discount voucher is assigned to them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note The Flow Interview ID is used as the voucher code. You can update the flow with the voucher generation logic when applicable to your implementation.

1. To see the template flow, in Flow Builder, go to Issue Voucher flow.
2. If necessary, update the flow, and click **Save As** to save it as a new flow.
3. Activate and use the flow.

After you create the flow, create a Benefit Action. Select the updated flow while executing the Benefit Action. As needed, update the other fields and input variables of the Benefit Action.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note To add benefit actions to the Issue Voucher flow, you need either the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled in your org.