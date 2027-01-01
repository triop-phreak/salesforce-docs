---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dbed3620a95da9c57349f58dd627ea591337a99ce251757d394d6dcbaa726f3
title: Add Custom Activities to the Activity Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_add_custom_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_add_custom_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 048e290ad2df74dee9dbc6b79e128669294176d74745d1b737b39922653cf4aa
description: Show custom activities in the Activity Timeline by adding the container object to the Activity Timeline settings.
products:
  - Life Sciences
release: "264"
---
# Add Custom Activities to the Activity Timeline

Show custom activities in the Activity Timeline by adding the container object to the Activity Timeline settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d214862e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d214862e64 ">To access activity timeline settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d214862e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you add the container object to the timeline, complete the steps in [Prerequisites to Configure Custom Activities](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_configure_custom_activities.htm&release=264.0.0&type=5 "Create a container object to link custom activity records to their associated accounts and display them in the Activity Timeline. Use the Entity Type picklist field to define and represent the specific custom activity types you want to display for your users.") and [Automate Custom Activity Record Creation](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_custom_activities_setup_apex.htm&language=en_US).

1. From the App Launcher, find and select **Admin Console**.
2. Select **Activity Timeline**, and then select **Activity Timeline Visibility Settings**.
3. In Apply Settings To, select whether you want to apply the settings to all the profiles in your org or to a specific profile.
    1. To apply the settings to all the profiles in your org, select **Org Default**.
    2. To apply the settings to a specific profile in your org, select **Profile**.
4. Under Custom Activity Setting, for activity objects, select the custom container object.
5. If you don’t want to include this custom activity on the timeline, deselect **Active**.
6. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You can’t configure the text shown in the Activity Timeline for custom activities.

After you’ve set up custom activities, verify if they are listed under the Type filter in the Activity Timeline and Calendar views.