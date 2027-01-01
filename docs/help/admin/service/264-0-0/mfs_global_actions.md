---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 815ff15cc72a968a6fa7e0f129c89bca968004f030f96e67053e94c8aca765da
title: Add Global Actions to the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_global_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_global_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b07bb8bc6a25b8349dd35174258059b7003aa882623891c31cb9ea37045f698
description: Add global actions to the Field Service mobile app to give your call center reps easy access to common tasks.
products:
  - Field Service
release: "264"
---
# Add Global Actions to the Field Service Mobile App

Add global actions to the Field Service mobile app to give your call center reps easy access to common tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100137e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100137e78 ">To create actions and modify publisher layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100137e78 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter global actions, and select **global actions**. Add an action.
2. From Setup, Under Publisher Layouts, add the global action to the global layout.
3. Drag the quick action you want to add to your app into the Quick Actions in the Salesforce Classic Publisher section.
4. Click **Save**.

The action is accessible from the navigation bar in the Field Service mobile app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note The app only supports global actions of the types **Create a Record** and **Lightning Web Components**. Other action types aren’t supported.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Ensure the global layout is assigned to the correct role, and the global actions are assigned to the correct global layout.