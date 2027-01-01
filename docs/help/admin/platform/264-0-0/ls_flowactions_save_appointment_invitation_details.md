---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0742374ef7fa0e8d90d96d762ca67451a56f40a5d2782b4c56ed0baaff02a33a
title: "Flow Action: Save Appointment Invitation Details"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_flowactions_save_appointment_invitation_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_flowactions_save_appointment_invitation_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4bb2e4057cbbbe2c7ed5e6ab342662f490fc121dfe3f75e605655521e874b93
description: Use the Save Appointment Invitation Details action to save details of an appointment invitation and appointment invitee.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Flow Action: Save Appointment Invitation Details

Use the Save Appointment Invitation Details action to save details of an appointment invitation and appointment invitee.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:28.32512315270936%">
        <col style="width:47.04433497536946%">
        <col style="width:24.630541871921185%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62736e66">Input Value</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62736e69">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d62736e72">Data Type</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Input Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d62736e66 ">Appointment Invitation Details</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62736e69 ">String representation of a JSON object that contains field-value pairs of an
            appointment invitation record.</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62736e72 ">String</td>

        </tr>
        <tr class="">
          <td data-label="Input Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d62736e66 ">Appointment Invitee Details</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62736e69 ">
            <p style="margin-bottom:0;">String representation of a JSON object that contains field-value pairs of an appointment
              invitee record.</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62736e72 ">String</td>

        </tr>
        <tr class="">
          <td data-label="Input Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d62736e66 ">Actionable List Member IDs List</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d62736e69 ">A comma-delimited list of actionable list member IDs.</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d62736e72 ">String</td>

        </tr>
      </tbody>
    </table>

  
| Output Value | Description | Data Type |
| --- | --- | --- |
| AppointmentInvitation ID | Record ID of the appointment invitation created with the specified details. | String |
| Appointment Invitation URL | The URL that’s generated when the invitation is created. | String |