---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fe1f389ff1ab6b2cdbdf40cbd264649f042fa777ac0293a9b10adc4da20490e
title: Use Prebuilt Flows for Fleet Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_fleet_prebuilt_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_fleet_prebuilt_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58c16180c4b3353eaf1b231cda09d8301ce54e0da9b9db978c8424ebf287c1f9
description: Associate assets to a new fleet or an existing fleet, from a fleet record page, or an asset list view using a prebuilt screen flow. Search for assets using Criteria-Based Search and Filter and assign them immediately to an existing fleet based on the search result. Optimize workflows for fleet managers and inventory specialists.
products:
  - Manufacturing
release: "264"
---
# Use Prebuilt Flows for Fleet Management

Associate assets to a new fleet or an existing fleet, from a fleet record page, or an asset list view using a prebuilt screen flow. Search for assets using Criteria-Based Search and Filter and assign them immediately to an existing fleet based on the search result. Optimize workflows for fleet managers and inventory specialists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39722e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39722e69 ">To enable the prebuilt work flows</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39722e69 "><a name="mfg_fleet_prebuilt_flow__ul_hqw_rbz_g3c"><!-- --></a>
              <ul id="mfg_fleet_prebuilt_flow__ul_hqw_rbz_g3c">
                <li>Manufacturing Foundation User permission set</li>

                <li>Fleet Management</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Set Up Flows for Fleet Management

1. Set up the flows for asset list view pages.
    1. In Setup, in the Quick Find box, search for and select **Flows**.
    2. Go to the Manage Fleet Assets flow and from the drop down, select **View Details and Versions**.
    3. From the Flow Detail section, copy the value in the URL field.
    4. Go to Object Manager.
    5. Search for and select **Assets**.
    6. Select **Buttons, Link and Actions**.
    7. Click **New Button or Link**.
    8. Enter the label Add Assets To Fleet.
        
        The Name field is automatically populated.
    9. For Display Type, select **List Button**, and select **Display Checkboxes (for Multi-Record Selection)**.
    10. For Behavior, select **Display in existing window with sidebar**.
    11. For Content Source, select **URL**.
        
        Concatenate `retURL=02i/o` optionally after the flow URL if you want the screen flow to return to the Asset list view page after fulfillment. See [Customize a Flow URL to Control Finish Behavior](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_url_returl.htm&type=5&language=en_US).
    12. Enter the copied URL from step 3. in the URL text box.
    13. Save your changes.
    14. Now, select **List View Button Layout** from the navigation menu.
    15. From the drop down, click **Edit**.
    16. Move your created button from Available Buttons to Selected Buttons.
    17. Save your changes.
2. Set up the flows for Criteria-Based Search and Filter.
    1. In Setup, in the Quick Find box, search for and select **Criteria-Based Search and Filter**.
    2. Go to the Action Configuration tab.
    3. Click **New**.
    4. Enter a name, such as Add Assets To Fleet as required.
    5. For Action Scope, select **Global**.
    6. For Action Type, select **FlowDefinition**.
    7. For Action Reference, select the flow **Manage Fleet Assets**, as required.
    8. Save your changes.
    9. Add this Action to a search criteria configuration as required.

## Add Assets to Fleets from the Asset List View Page

1. From the App Launcher, search for and select **Assets**.
2. Select the assets to add to a fleet.
3. Click **Add Assets To Fleet**.
4. Select whether you want to add the assets to a new or existing fleet.
5. Click **Next**.
6. Enter the fleet details as required.
7. Click **Next**.
8. Enter the effective dates and status for your fleet asset attributes.
9. Click **Add To Fleet**.