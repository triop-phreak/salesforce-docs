---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d6d3aacb3cd6c3105a3e3329915791aaf55ff4be6f01c0e8ca597271b38f219
title: Update the Omniscript for Remote Vehicle Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remoteaction_update_omiscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remoteaction_update_omiscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca25deef297dbf7b2e98582fb50280ad13e1211ffd1034691e91650a793f3fec
description: Update the Omniscript for remote door lock and unlock to include the service process definition name that initiates the remote action.
products:
  - Automotive
release: "264"
---
# Update the Omniscript for Remote Vehicle Action

Update the Omniscript for remote door lock and unlock to include the service process definition name that initiates the remote action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9748e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9748e63 ">To modify Omnistudio components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9748e63 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **OmniStudio**.
2. In the Omnistudio app, from the navigation bar, select **OmnniScripts**.
3. Click **ConctVehicleRemoteActions/LockUnlockDoors** and select the version you created and activated in [Clone the Omniscript, Flexcard, and Integration Procedures for Remote Vehicle Action](https://help.salesforce.com/s/articleView?id=ind.auto_remoteactionupdate_the_integration_procedure_for_remote_vehicle_action.htm&release=264.0.0&type=5 "Before you create a service process for remote actions, make sure you clone and activate the Omnistudio components that power the experience for service agents.").
4. Click **Deactivate Version**.
5. Click the **CallCaseConnectAPI** step.
6. Click **Properties**.
7. In the section Remote Properties, go to **Extra Payload**.
8. For the svcCatalogItemDefApiName key, enter the value as the API name of the service process definition you created in [Create a Service Process Definition for Remote Vehicle Action](https://help.salesforce.com/s/articleView?id=ind.auto_remoteactioncreate_a_service_process_definition_for_remote_vehicle_action.htm&release=264.0.0&type=5 "Create a service process for remote vehicle actions from a template. Service agents can launch a service process from the Action Launcher on a Vehicle record page to lock or unlock the doors of a vehicle.").
9. Save your changes.
10. Click **Activate Version**.