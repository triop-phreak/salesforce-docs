---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5841273d18159e40d3c0e629e98034d08b2e17ab65874cbcd3bf1f90ef8c7bb7
title: Create a Record-Triggered Flow to Send Appointment Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_create_record_triggered_flow_for_email_with_ics.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_create_record_triggered_flow_for_email_with_ics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5363745b0982f22b4dbc9220af518f432f4b17bbed4a25cd3f2d613421a5a351
description: Use a record-triggered flow to notify users of an upcoming appointment. You can email a notification to a group of recipients or individually to each recipient.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Create a Record-Triggered Flow to Send Appointment Notifications

Use a record-triggered flow to notify users of an upcoming appointment. You can email a notification to a group of recipients or individually to each recipient.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19220e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19220e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19220e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19220e66 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19220e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Flow, select **Flows**, and then click **New Flow**.
2. Select **Start From Scratch**, and click **Next**.
3. Select **Record-Triggered Flow**, and then click **Create**.
4. Configure the flow.
    1. For Object, select **Service Appointment**.
    2. For Trigger the Flow When, select **A record is created**.
    3. For Condition Requirements, select **All Conditions Are Met (AND)**.
    4. Add a condition. For example, add either the AppointmentType or EngagementChannelType condition and set it to equal Video.
    5. Select **Actions and Related Records**.
    6. Select **Include a Run Asynchronously path to access an external system after the original transaction for the triggering record is successfully committed**, and then click **Done**.
5. Click **Auto-Layout**, and select **Free-Form**.
6. Click **Save**.
7. Enter a label and an API name for the flow, and then save your changes.

Add the service resources associated with the service appointment record as recipients to the email notification list.