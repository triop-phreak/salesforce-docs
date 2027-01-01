---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d780634047495431c674ef54165032d301bb4e3b9dc59e13c1c0c4eec879a25c
title: Create a Service Process Definition for Remote Vehicle Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remoteactioncreate_a_service_process_definition_for_remote_vehicle_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remoteactioncreate_a_service_process_definition_for_remote_vehicle_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05881dc5c6d18806fc8d4fcedf4917cafddf97546031084e165599a178d20cb6
description: Create a service process for remote vehicle actions from a template. Service agents can launch a service process from the Action Launcher on a Vehicle record page to lock or unlock the doors of a vehicle.
products:
  - Automotive
release: "264"
---
# Create a Service Process Definition for Remote Vehicle Action

Create a service process for remote vehicle actions from a template. Service agents can launch a service process from the Action Launcher on a Vehicle record page to lock or unlock the doors of a vehicle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42721e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42721e63 ">To create a service process definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42721e63 ">Industries Service Process</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Service Process Studio, and then click **Service Process Studio**.
2. Click **New Service Process** and then click **Create from Template**.
3. Select **Remote Vehicle Door Lock and Unlock**.
4. Click **Save & Launch**.
5. Enter a process name and a unique API name.
    
    Make a note of the API Name. You use it later to update the Omniscript for remote actions.
6. If necessary, update the short and long description.
7. Select **Request Intake Form**.
    
    The second version of the ConctVehicleRemoteActions/LockUnlockDoors must be automatically available. If you use a different version of the Omniscript, click **Add Request Form** and select the Omniscript. You can select only active versions.
8. Save and activate your changes.