---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37c837be946b469c3c2bce0a96276c061252916a6cc9e30908baf55bbbf1204b
title: Identify the Service Appointment Record for Email Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_assign_related_records_for_email_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_assign_related_records_for_email_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfe2fb25588c047c055b912a316aec0aebe0c1eefdde5ff937143989daa9aa23
description: To add appointment information in the email notification, identify the service appointment record.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Identify the Service Appointment Record for Email Notifications

To add appointment information in the email notification, identify the service appointment record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36708e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36708e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36708e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36708e66 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36708e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. In the Flow Builder, from the Elements panel, drag **Assignment** onto the canvas.
2. Enter a name, such as Set Related Records, and an API name, such as Set\_Related\_Records.
3. Under Set Variable Values, click **\+ New Resource**, and configure the resource.
    1. For Resource Type, select **Variable**.
    2. Enter an API name, such as RelatedRecordIds.
    3. For Data Type, select **Text**.
    4. Select **Allow multiple values (collection)**, and then click **Done**.
4. For Operator, select **Add**.
5. For Value, enter {!$Record.Id}, and then click **Done**.
    
    If the email template has any placeholders other than service appointment record, then ensure that you also add their variable values as the related records.
6. Connect the Add Parent Record as Recipient assignment element with the Set Related Records assignment element.

Send email notifications with the appointment information to the assigned service resources and the related records.