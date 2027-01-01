---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a6dd5fcb67d9a7516083e5005887fb3720e71b2aa4736cb2c1f7318e480cfb4
title: Clone the Omniscript, Flexcard, and Integration Procedures for Remote Vehicle Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remoteactionupdate_the_integration_procedure_for_remote_vehicle_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remoteactionupdate_the_integration_procedure_for_remote_vehicle_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61ef62ce674cd9f5347e32e5f0cf66a1fdb43c4df1433cd52b00da56cb5dd25b
description: Before you create a service process for remote actions, make sure you clone and activate the Omnistudio components that power the experience for service agents.
products:
  - Automotive
release: "264"
---
# Clone the Omniscript, Flexcard, and Integration Procedures for Remote Vehicle Action

Before you create a service process for remote actions, make sure you clone and activate the Omnistudio components that power the experience for service agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30928e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30928e63 ">To modify Omnistudio components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30928e63 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

Enable the Omnistudio Metadata setting and disable the Managed Package Runtime setting in Setup.

1. From the App Launcher, find and select **OmniStudio**.
2. In the Omnistudio app, from the navigation bar, select **OmniScripts**.
3. Click **ConctVehicleRemoteActions/LockUnlockDoors** and select the first version of the omniscript.
4. Click **New Version**.
5. Click **Activate Version**.
    
    The service process for remote door lock and unlock uses the second version of this Omniscript as a request intake form by default. If you create more versions, make sure you update the service process to select the active Omniscript version that you want to use. See [Create a Service Process Definition for Remote Vehicle Action](https://help.salesforce.com/s/articleView?id=ind.auto_remoteactioncreate_a_service_process_definition_for_remote_vehicle_action.htm&release=264.0.0&type=5 "Create a service process for remote vehicle actions from a template. Service agents can launch a service process from the Action Launcher on a Vehicle record page to lock or unlock the doors of a vehicle.").
6. In the Omnistudio app, from the navigation bar, select **Flexcards**.
7. Click **RemoteActionsDisplayDoorLockUnlockStatus** and select the first version.
8. Click **Clone**.
9. Modify the name and other details as necessary, and click **Clone**.
10. Click **Activate**.
11. In the Omnistudio app, from the navigation bar, select **Integration Procedures**.
12. Click **RemoteActions/DoorLockUnlockStatus** and select the first version of the procedure.
13. Click **Create Version**.
14. Save your changes.
15. Click **Activate Version**.
    
    Only one version can be active at a time. You can't edit the active version.
16. Repeat steps 7–10 for the RemoteActions/CreateCase integration procedure.

Make sure the new version of the Omniscript refers to the active integration procedure versions.