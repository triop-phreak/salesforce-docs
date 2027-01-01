---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dc6eecf67b67c0b6a15d2170fe773695ddc3a3514dc9125b4bbfa2b4e483267
title: Add Service Appointment’s Parent Record to the Appointment Notification Email List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_add_service_appnt_parent_record_as_recipients.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_add_service_appnt_parent_record_as_recipients.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc75d6e407e8084b76ee91e0aa592c2da3b04c6143a4f648f33872e3356c0399
description: To add the parent record associated with the service appointment to the email notification list, create an Assignment element.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Add Service Appointment’s Parent Record to the Appointment Notification Email List

To add the parent record associated with the service appointment to the email notification list, create an Assignment element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11533e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11533e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11533e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11533e66 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11533e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. In the Flow Builder, from the Elements panel, drag **Assignment** onto the canvas.
2. Enter a name, such as Add Parent Record as Recipient, and an API name, such as Add\_Parent\_Record\_as\_Recipient.
3. For Variable, select **recipientIds**.
4. For Operator, select **Add**.
5. For Value, enter {!$Record.ParentRecordId}, and then click **Done**.
6. Connect the Loop element (Assigned Resources) with the Assignment element (Add Parent Record as Recipient).

Identify the service appointment record to add appointment information in the email notification.