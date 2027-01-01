---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbafc18a716690c71ca65da70d8526af5fbc340d3be6d6c17c3052cdf08ee33a
title: Pause and Edit a Marketing Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_flow_pause.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_flow_pause.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fa5af501e2ed877126b163b31124469a99b07a38a11dd18894e2a2d89841b3e
description: To make changes or fix issues with an active flow, pause the flow first.
products:
  - Marketing
release: "264"
---
# Pause and Edit a Marketing Flow

To make changes or fix issues with an active flow, pause the flow first.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d98072e50">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d98072e50 ">To create and edit flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98072e50 ">
              <p>Marketing Cloud Manager permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">View Flows and Create and
                Edit Flows user permissions AND Permissions to all elements in the
                flow</p>
            </td>

          </tr>
        </tbody>
      </table>

In this topic:

- [Pause a Flow](https://help.salesforce.com/s/articleView?id=mktg.mktg_flow_pause.htm&release=264.0.0&type=5)
- [Edit a Paused Flow](https://help.salesforce.com/s/articleView?id=mktg.mktg_flow_pause.htm&release=264.0.0&type=5 "To edit a paused flow, deactivate the original flow first. You can complete work that's in progress, or deactivate the flow immediately. Then, make your changes, and then activate the latest version.")
- [Example Scenarios](https://help.salesforce.com/s/articleView?id=mktg.mktg_flow_pause.htm&release=264.0.0&type=5)

## Pause a Flow

When you pause a flow, processing stops at each element and its people and data are held until you resume the flow. After you resume a flow, it processes everything that was held at one time and then continues as usual.

Flow Builder accounts for the time that the flow was in a paused state. If a flow contains a Wait for Amount of Time or Wait Until Date element, the pause duration counts toward the total wait time. Flow completes past-due tasks immediately after you resume the flow.

1. Open a flow for editing.
    - From a campaign, click **Open Flow**.
    - From the Flows tab, click ![the action icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/resources-global/_corporate/images/icon_action.png) for the flow, and then select **Open Flow**.
2. On the button bar, click **Pause**.
3. Enter a reason for pausing the flow, and then click **Pause**.

## Edit a Paused Flow

To edit a paused flow, deactivate the original flow first. You can complete work that's in progress, or deactivate the flow immediately. Then, make your changes, and then activate the latest version.

1. From the open, paused flow, click **Deactivate** in the button bar.
2. Select an option for in-progress work.
    - To deactivate the flow and stop any processes that are in progress, select **Deactivate and cancel work**.
    - To complete in-progress work and then deactivate the flow, select **Deactivate and complete work**.
3. To confirm your selection, click **Deactivate**.
4. Click **Edit As New Version**, and update the flow.
    
    In the toolbar, the version number is added to the flow name.
    
    ![Flow Toolbar highlights the flow name with "V3" appended.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_flow_version_toolbar_callout.png)
5. To finalize the edits and restart the campaign, click **Activate** in the button bar, and then click **Activate** to confirm.
    
    After activation, the latest version becomes available on the campaign record.

## Example Scenarios

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example

Example 1: Completing Work

You pause your email campaign flow because you have updated artwork. You want to send queued emails from the previous version, but send the updated version to anyone who hasn’t started the flow yet. When you activate the new version of the paused campaign flow, you choose to complete work.

Example 2: Canceling Work

Your campaign’s email is intended for existing high value customers. You pause your email campaign flow when you realize that the audience segment includes new customers only. You don’t want anyone else to get the email because the information isn’t intended for new customers. When you activate a new version with the correct segment, you decide to cancel work.

Example 3: Using a Wait Element

Your email series has a Wait for Amount of Time element for 48 hours. Twelve hours into the pause period, you pause the flow for 12 hours, and then resume it. 24 hours have elapsed since you paused the flow, so it begins sending the next email 24 hours later.