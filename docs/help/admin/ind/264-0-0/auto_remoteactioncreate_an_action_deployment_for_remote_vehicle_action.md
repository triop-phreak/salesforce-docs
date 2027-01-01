---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d98f6ded7fb5b83e1a90dbcdff3ea0e434050a4a1764add409c5959a7c513898
title: Create an Action Deployment for Remote Vehicle Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_remoteactioncreate_an_action_deployment_for_remote_vehicle_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_remoteactioncreate_an_action_deployment_for_remote_vehicle_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d97cd80048a2e5598327e38b972345ea7438947b40f5f2ae1a582c45295e054
description: To give your users quick access to the Remote Door Lock and Unlock Omniscript, create an action launcher deployment that uses the service process template. If you have an existing action launcher deployment, add the Remote Door Lock and Unlock Omniscript to it.
products:
  - Automotive
release: "264"
---
# Create an Action Deployment for Remote Vehicle Action

To give your users quick access to the Remote Door Lock and Unlock Omniscript, create an action launcher deployment that uses the service process template. If you have an existing action launcher deployment, add the Remote Door Lock and Unlock Omniscript to it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56210e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56210e63 ">To create an action deployment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56210e63 ">Industries Service Excellence</td>

          </tr>
        </tbody>
      </table>

If you use eligibility rules and qualification procedures to control the visibility of a service process in the Action Launcher, see the topics in the [Vehicle Remote Actions and Notifications Based On Eligibility Rules](https://help.salesforce.com/s/articleView?id=ind.auto_connected_services_eligibility_rules.htm&type=5&language=en_US) section. This topic only shows you how to create an action deployment when there are no eligibility rules related to a service process.

1. From Setup, in the Quick Find box, enter Action Launcher, then click **Action Launcher**.
2. Click **New Deployment**.
3. Click **Next**.
4. Enter a label and API name.
5. In Guidance to Show, select **Flows**, **Quick Actions**, and **Omniscripts**.
6. Click **Next**.
7. In the Available Objects list, select **Vehicle** and move it to the Selected Objects list.
    
    The selected objects determine the objects where you can show the action.
8. Click **Next**.
9. In Select actions to add, select all the actions.
10. Click **Next**.
11. In Select frequently used actions, select the Omniscript **ConctVehicleRemoteActions/LockUnlockDoors**.
    
    You must activate the Omniscript to see it in the list. If you created a unique Omniscript with a different name, select your customized Omniscript.
12. Save your changes.