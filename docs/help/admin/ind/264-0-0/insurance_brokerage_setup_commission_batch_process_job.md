---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82bc52b7d43cf996fe52f3a502e7836d547e23fab451d958f891dc39a31ddb1b
title: Configure Batch Process Job Definition for Commissions Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_setup_commission_batch_process_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_setup_commission_batch_process_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 453dcf5c93a34c9344f48b8053abf3a5e7aea88db0470e0cf190da4eb9afc398
description: Configure the batch job definition to use for producer commission processing.
products:
  - Insurance
release: "264"
---
# Configure Batch Process Job Definition for Commissions Management

Configure the batch job definition to use for producer commission processing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d293380e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d293380e71 ">To set up brokerage:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d293380e71 ">Insurance Brokerage User</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Brokerage**. Then, select **Commissions Management**.
2. In the Batch Job Setting for Commission section, from the dropdown menu for Active Batch Job Definition, select the batch process job definition.
3. Save your changes.