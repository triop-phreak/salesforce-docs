---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 207436c7bf8966f0479f5eda42b3a34083f3e000714d28cc10ef54e07cdcc11a
title: Set Access to Presence Statuses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_set_access_presence_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_set_access_presence_statuses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1665e039cb64676f257bb7dd18e5eb093e518fb9fa07b1635a67103111c739d
description: After you’ve created your presence statuses for Omni-Channel, set up how your users will access them. You can set access through permission sets or profiles.
products:
  - Service Cloud
release: "264"
---
# Set Access to Presence Statuses

After you’ve created your presence statuses for Omni-Channel, set up how your users will access them. You can set access through permission sets or profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

When a support rep logs into a standard app, they only see presence statuses that include channels that use status-based capacity. If a presence status includes a channel that uses tab-based capacity, the presence status is hidden in standard apps.

## Give Users Access to Presence Statuses with Permission Sets

Make presence statuses available to service reps who are assigned to certain permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39279e87">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39279e87 ">To set up Omni-Channel:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39279e87 ">Customize Application</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39279e87 ">To modify permission sets:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39279e87 ">Manage Profiles and Permission Sets</td>

              </tr>
            </tbody>
          </table>

Presence statuses indicate whether a service rep is online and available to receive incoming work items, or whether the service rep is away or offline. You can give users access to presence statuses through permission sets, or alternatively, through profiles.

1. In Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Click the name of the permission set to which you want to give access to statuses.
3. Click **Service Presence Statuses Access**.
4. Click **Edit**.
5. Select the presence statuses that you want to associate with the permission set.
    
    Service reps who are assigned to this permission set can sign in to Omni-Channel with any of the presence statuses that you make available to them.
6. Click **Save**.

## Give Users Access to Presence Statuses with Profiles

Make presence statuses available to service reps who are assigned to certain profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39279e213">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39279e213 ">To set up Omni-Channel:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39279e213 ">Customize Application</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39279e213 ">To modify profiles:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39279e213 ">Manage Profiles and Permission Sets</td>

              </tr>
            </tbody>
          </table>

Presence statuses indicate whether a service rep is online and available to receive incoming work items, or whether the service rep is away or offline. You can give users access to presence statuses through profiles, or alternatively, through permission sets.

1. In Setup, enter Profiles in the Quick Find box, then select **Profiles**.
2. Click the name of the profile to which you want to give access to statuses.
    
    Don’t click **Edit** next to the profile name. If you do, you won’t see the correct page section where you can enable statuses.
3. In the Enabled Service Presence Status Access section, click **Edit**.
4. Select the presence statuses that you want to associate with the profile.
    
    Service reps who are assigned to this profile can sign in to Omni-Channel with any of the presence statuses that you make available to them.
5. Click **Save**.