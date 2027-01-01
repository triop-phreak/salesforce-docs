---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f83931620810efa6e3dac65bf4a2f2d8ab2aa9a125a07d908e226c68189aecef
title: Add the Broadcasted Visits tab to the Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_add_broadcast_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_add_broadcast_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fc9e41f5626add466a574e9e52f6f0208c469a822e814587ab7af027710acd4
description: Enable your care resources to view a list of broadcasted visits by adding the Broadcasted Visits tab to the Field Service Mobile app. Configure the tab to show the Schedule Broadcast Appointment Resource list view. Your care resources can then easily scan through the list and identify potential visits that align with their schedule.
products:
  - Health
release: "264"
---
# Add the Broadcasted Visits tab to the Mobile App

Enable your care resources to view a list of broadcasted visits by adding the Broadcasted Visits tab to the Field Service Mobile app. Configure the tab to show the Schedule Broadcast Appointment Resource list view. Your care resources can then easily scan through the list and identify potential visits that align with their schedule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96429e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96429e60 ">To customize the Field Service Mobile app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96429e60 ">
              <p>Field Service Admin License Permission Set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Foundation
                Permission Set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Field Service Mobile App Builder.
2. Click **New Configuration**.
3. Enter an app name and API name.
4. Save your changes.
5. In the App Navigation section, click **Add Tab** and provide these values:
    - Page Type: **List View**
    - Objects: **Schedule Broadcast Appointment Resource**
    - Filters: **Broadcasted Visits**
    - Tab Label: **Broadcasted Visits**
6. Save your changes.
7. Click **Publish** and select the user profiles of your care resources.
8. Click **Publish**.
    
    Salesforce applies the app configuration to all care resources with the selected user profiles.

Care resources now see a consolidated list of all visits broadcasted to them in the Broadcasted Visits tab of their mobile app.

#### See Also

- [_Salesforce Help_: Broadcast Visits with Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_broadcast_visits.htm&type=5&language=en_US)
- [_Salesforce Help_: Accept Broadcasted Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_accept_broadcasted_visits.htm&type=5&language=en_US)