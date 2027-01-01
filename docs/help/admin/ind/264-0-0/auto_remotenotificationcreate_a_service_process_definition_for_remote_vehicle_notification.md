---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ce537b04cbcb090145d3974eb0c19d8229afc411adae4f76473f9137ddd15c7
title: Create a Service Process Definition for Remote Vehicle Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remotenotificationcreate_a_service_process_definition_for_remote_vehicle_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remotenotificationcreate_a_service_process_definition_for_remote_vehicle_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: edf3d264c3a4708eb6d7f8e96264f3980a0013f2d07143688e78b3290b2e92e2
description: Create a service process for remote vehicle notifications from a template. Service agents can launch a service process from the Action Launcher on a Vehicle record page to send a notification to a driver.
products:
  - Automotive
release: "264"
---
# Create a Service Process Definition for Remote Vehicle Notification

Create a service process for remote vehicle notifications from a template. Service agents can launch a service process from the Action Launcher on a Vehicle record page to send a notification to a driver.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d123049e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d123049e63 ">To create a service process definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d123049e63 ">Industries Service Process</td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Service Process Studio, and then click **Service Process Studio**.
2. Click **New Service Process** and then click **Create from Template**.
3. Select **Remote Vehicle Notifications and Alerts**.
4. Click **Save & Launch**.
5. Enter a process name and a unique API name.
    
    Make a note of the API Name. You use it later to update the omniscript for remote notifications.
6. Optionally, update the short and long description.
7. Select **Request Intake Form**.
    
    The second version of the ConctVehicleRemoteActions/SendNotification is automatically available. If you’re using a different version of the omniscript, click **Add Request Form** and select the omniscript. Only active versions can be selected.
8. Save and activate your changes.