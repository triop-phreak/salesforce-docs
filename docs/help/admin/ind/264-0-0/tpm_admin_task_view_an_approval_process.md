---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa2879147b1a141f559095521780bfb147cce3848ff63185dc0ff6e3286e5f92
title: Activate Approval Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_view_an_approval_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_view_an_approval_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2216c637f4e3645e399a82ca8db54d3ab066785ba21d00e13634370568bf8e59
description: Activate the approval processes that route claims and rate-based funding records for review. Clone the delivered process templates, and then activate the clones rather than the templates.
products:
  - Consumer Goods
release: "264"
---
# Activate Approval Processes

Activate the approval processes that route claims and rate-based funding records for review. Clone the delivered process templates, and then activate the clones rather than the templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Approval Processes, and then select **Approval Processes**.
2. Activate the approval processes for claims.
    1. From the Manage Approval Processes For dropdown, select **Claim**.
    2. Select **Payments Approval Process**.
    3. Click **Clone**.
    4. Enter a name, unique name, and description for the clone process.
    5. Click **Save**.
    6. Click **Activate**, and then click **Confirm**.
3. Activate the approval process for rate-based funding.
    
    1. From the Manage Approval Processes For dropdown, select **Rate-based Funding**.
    2. Select **Rate-Based Funding Process**.
    3. Click **Clone**.
    4. Enter a name, unique name, and description for the clone process.
    5. Save your changes.
    6. Click **Activate**, and then click **Confirm**.
    
    The lists of the active approval processes and inactive approval processes appear on the Active Approval Processes and Inactive Approval Processes tabs respectively.