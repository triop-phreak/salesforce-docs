---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68ce6a98802aff49a062841dcd8433d4e6c0aef02e737563b76f29cea57acba1
title: Clone and Activate the Sync Processor Scheduler Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_synchronization_management_sync_processor_scheduler_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management_sync_processor_scheduler_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed1d192ed427f495f2d063ad59570509122f8d355e016454d21d43465a5604a2
description: To automate data synchronization from the Life Sciences Cloud mobile app to your Salesforce org, clone and activate the Sync Processor Scheduler flow. This flow automates the scheduling of the Sync Processor batch management job. The Scheduler flow runs daily at 1:00 AM UTC, processing Device Sync Transaction records from the past 60 days.
products:
  - Life Sciences
release: "264"
---
# Clone and Activate the Sync Processor Scheduler Flow

To automate data synchronization from the Life Sciences Cloud mobile app to your Salesforce org, clone and activate the Sync Processor Scheduler flow. This flow automates the scheduling of the Sync Processor batch management job. The Scheduler flow runs daily at 1:00 AM UTC, processing Device Sync Transaction records from the past 60 days.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36905e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36905e68 ">To activate or deactivate a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36905e68 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open the Sync Processor Scheduler flow template.
3. In Flow Builder, select **Save as New Flow**.
4. Enter a flow label and a description.
5. Save and activate the flow.