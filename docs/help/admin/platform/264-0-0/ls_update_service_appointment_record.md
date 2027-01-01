---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 475c62e1bd066d35b0689a1f57d439854c6a0a4f3a985325cb2375a23c4fa047
title: Update Service Appointment Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_update_service_appointment_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_update_service_appointment_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39505af9f3821ab0946fd17013e67362dbdd2184f4b0341c7eb9d46ba8ed8a63
description: Add the service resource name to the Comments field of the service appointment. You can customize the flow to add the service resource name to a custom field.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Update Service Appointment Record

Add the service resource name to the Comments field of the service appointment. You can customize the flow to add the service resource name to a custom field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26973e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26973e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26973e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26973e66 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26973e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

1. From the Elements panel, drag **Update Records** onto the canvas.
2. Enter a name, such as Update Service Appointment Object and an API name, such as Update\_Service\_Appointment\_Object for the element.
3. Select **Use the service appointment record that triggered the flow**.
4. Under Set Field Values for the Service Appointment Record section, add the Comments field and the {!ServiceResourceName.Name} value.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note If you’re using a custom field to populate the service resource name, update the related email template.
5. Click **Done**.
6. Connect the Get Service Resource Name element with this Update Records element.

Create an Apex class for the Apex action to send email notifications with predefined templates.