---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdcd03faa2befd8fe6d1d7edb1fd1023e73932861b38d44c372467896e107c33
title: Retry or Complete Multiple Failed Fulfillment Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_retry_or_complete_multiple_failed_fulfillment_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_retry_or_complete_multiple_failed_fulfillment_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27cb31c4937cd854b0b71148a5f8faa009dc9faea0d58e6a40915002dce6bb1e
description: From a list view or queue, retry or complete multiple steps at once. If you complete a step in this way, the step ignores any errors that can otherwise stop the completion of the step.
products:
  - Revenue Cloud
release: "264"
---
# Retry or Complete Multiple Failed Fulfillment Steps

From a list view or queue, retry or complete multiple steps at once. If you complete a step in this way, the step ignores any errors that can otherwise stop the completion of the step.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d217195e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d217195e61 ">To view and edit fulfillment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d217195e61 ">
              <p>Fulfillment Manager/Operator</p>
              <p>OR</p>
              <p style="margin-bottom:0;">DRO Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

Complete and Retry buttons are available only if the Fallout and SLA Settings setting is turned on.

Sometimes a number of fulfillment steps fail because a system is down. When the system comes back online, the fulfillment designer can bulk retry the steps that failed, or mark the steps complete, rather than addressing them one at a time.

1. From the App Launcher, find and select **Fulfillment Steps**.
2. From the App Launcher, find and select **Fulfillment Steps**.
3. Select the list view for the queue that contains the failed steps, or select the **Fatally Failed Fulfillment Steps** list view.
4. Select the relevant steps, and then click **Retry** or **Complete**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note You can retry a step if it's in the Failed or Fatally Failed state and the plan is in the In Progress state.
    
    You can complete a step if the plan is in the Freezing state and the step is in the In Progress state, or the plan is in the In Progress state and the step is in either the In Progress, Failed, or Fatally Failed state.
    
    If you select some items that are eligible to be retried or completed, and others that aren't, then only the eligible ones are successful.