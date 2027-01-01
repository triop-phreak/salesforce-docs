---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5eb098c7242b659d314b1f6e7b8aa011f178ebf820a0e109151d7ea0d6d5128
title: Set Up Profile-Based App Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_mobile_app_setup_profile_based_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_profile_based_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5b26769a3101e8b75054ee3cdbabdaba5d3e23fad077dc94fe9a102b12df4af
description: Use profile-based application settings to configure parameters to customize Life Sciences Cloud Mobile app settings for specific profiles.
products:
  - Life Sciences
release: "264"
---
# Set Up Profile-Based App Settings

Use profile-based application settings to configure parameters to customize Life Sciences Cloud Mobile app settings for specific profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d224279e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d224279e68 ">To configure profile-based settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d224279e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select the **Life Sciences Commercial** app.
2. Click **Admin Console**.
3. Select **Mobile** and then select **Profile Based App Settings**.
4. For Apply Settings To, select whether you want to apply the settings to all the profiles in your org or to a specific profile.
    
    - To apply the settings to all the profiles in your org, select **Org Default**.
    - To apply the settings to a specific profile in your org, select **Profile**. If a Profile API name is changed, return to Admin Console > Profile Based App Settings and re-setup the app.
5. To show tasks in the Kanban view for the selected profile, select **Use kanban view for assessment tasks**.
6. To restrict the execution of batch jobs when the org is in maintenance, select **Don’t allow batch job execution when the org is in maintenance mode**.
7. Enter the time interval in minutes for datetime fields in the Life Sciences Cloud Mobile app.
    
    For example, enter 10 to display 10-minute intervals in the datetime fields: 12:10, 12:20, 12:30.
8. For Mobile App, select the Lightning App that you want to show by default for the selected profile.
    
    See [Create Lightning Apps for Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_lightning_apps.htm&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The Lightning app appears in the list only if the admin user has access to it. Console navigation isn’t supported in the Life Sciences Cloud Mobile app.
9. To let users perform bulk edit operations, select **Let users perform bulk edit**.
10. Save your changes.