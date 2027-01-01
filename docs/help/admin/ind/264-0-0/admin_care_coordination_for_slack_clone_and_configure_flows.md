---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7110c6d3040847ed295f1a165bdb80778f060968309e4eb40694a756b29e00e
title: Clone and Configure Custom Notification Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_coordination_for_slack_clone_and_configure_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_clone_and_configure_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02fd7dacf96d604f8e5049a38515577a1ab0450c857d13e64de91b4e0af0bc20
description: Cloning our out-of-the-box flows saves you the trouble of designing new flows from scratch. Open one of our regular or critical notification flows in the Flow Builder, clone it, and modify the clone’s object, trigger condition, fields, and actions as necessary.
products:
  - Health
release: "264"
---
# Clone and Configure Custom Notification Flows

Cloning our out-of-the-box flows saves you the trouble of designing new flows from scratch. Open one of our regular or critical notification flows in the Flow Builder, clone it, and modify the clone’s object, trigger condition, fields, and actions as necessary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53239e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53239e60 ">To configure flows</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53239e60 ">Health Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Select one of the default notification flows. Find a list of flows [here](https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_regular_and_critical_notifications.htm&release=264.0.0&type=5 "Care coordinators receive Slack notifications when certain patient records are created or updated. Most notifications are delivered to the Care Coordination for Slack app in its Messages tab. However, to make sure that your care coordinators arenFixed’t overwhelmed with notifications, we’re also introducing the concept of critical notifications.").
3. Edit the Start element.
    1. In the Select Object section, change the default object to the object you need custom notifications for.
    2. In the Configure Trigger section, select the action that triggers the flow and sends notifications.
    3. (Optional) In the Set Entry Conditions section, specify the record-level changes that trigger notifications.
    4. Click **Done**.
4. If the API name of the field that references patients is different across the new object and the default object, edit the Retrieve Care Coordinators subflow element.
    1. In the Set Input Values section, set the PatientID field’s value as {!$Record.FieldApiName}. Replace the FieldApiName part with the API name of the field on the new object that references patients.
    2. Click **Done**.
5. Open Edit View for the Send Slack Notifications action element and note down the default values for the Recipient IDs and Record ID fields.
6. Add an Action element after the Send Slack Notifications action element.
    1. Find and select the action with the same name as the new custom notification type you created earlier.
    2. Enter a label, API name, and description for the new action element.
    3. In the Set Input Values section, replicate the default values you noted down earlier in the Recipient IDs and Record ID fields.
    4. Click **Done**.
7. Delete the default Send Slack Notifications action element.
8. To clone the flow, click **Save As** and select **A New Flow**.
9. Enter a label, API name, and description for the new flow and click **Save**.
10. And finally, activate your new flow.

And that’s it; you’re done creating your custom notification!