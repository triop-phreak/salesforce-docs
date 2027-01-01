---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f3580f192bb81506df13c613258b8085decbaf01771e559d0ad5957b12a2d12
title: Set Up My Team for Managers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_calendar_my_team_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_calendar_my_team_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b212f00623f21cb1b87d05874f9eee4b747d9f566a7d88497a6cfc541ee491b
description: Enable managers to view the schedules of their team within the assigned territories by assigning the required permission sets and creating a custom tab.
products:
  - Life Sciences
release: "264"
---
# Set Up My Team for Managers

Enable managers to view the schedules of their team within the assigned territories by assigning the required permission sets and creating a custom tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127223e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127223e68 ">To set up My Team:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127223e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The My Team feature is only available in the Life Sciences Cloud mobile app.

As a prerequisite, [create a manager user](https://help.salesforce.com/s/articleView?id=ind.lsc_add_new_users.htm&release=264.0.0&type=5 "You can add internal Life Sciences users one at a time or in batches of up to 10 users.") with an appropriate profile, such as District Manager, and assign the user to the relevant parent territory. For more information, see [Add Life Sciences Users](https://help.salesforce.com/s/articleView?id=ind.lsc_add_new_users.htm&language=en_US) and [Assign Users to Territories](https://help.salesforce.com/s/articleView?id=sales.tm2_assign_users_to_territories.htm&language=en_US).

1. Assign these permission sets to the manager user.
    - Life Sciences Field Sales Representative
    - Life Sciences Core
    - Health Cloud Provider Relationship Management
    - Health Cloud Starter
2. [Assign the user to a territory](https://help.salesforce.com/s/articleView?id=sales.tm2_assign_users_to_territories.htm&language=en_US).
3. [Create a custom tab](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_configure_ui_settings.htm&release=264.0.0&type=5 "Configure custom UI components for the Life Sciences Cloud Mobile app. Create and manage records that define how tabs and static resources are shown in the Life Sciences Cloud Mobile app.") with these details:
    - Label: My Team
    - Name: MyTeam
    - Mobile UI Type: Tab
    - Tab Name: lsc4ce\_\_MyTeamTab
    - Tab Order: 5 (or any preferred number)
    - Profiles: Select the relevant manager profiles, such as District Manager or Regional Manager
    - Is Active: Select the checkbox
4. [Generate metadata cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.").