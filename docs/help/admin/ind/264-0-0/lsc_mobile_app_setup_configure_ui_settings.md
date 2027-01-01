---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64946f88ad99102a646dff2095c5692fc5b3876338bb00074820b0794c990ae7
title: Configure UI Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_mobile_app_setup_configure_ui_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_configure_ui_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9391dbdb3a330b914363eb7898cb649a4f8cea77c8b24dce8fda67d594bcf83e
description: Configure custom UI components for the Life Sciences Cloud Mobile app. Create and manage records that define how tabs and static resources are shown in the Life Sciences Cloud Mobile app.
products:
  - Life Sciences
release: "264"
---
# Configure UI Settings

Configure custom UI components for the Life Sciences Cloud Mobile app. Create and manage records that define how tabs and static resources are shown in the Life Sciences Cloud Mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d201234e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d201234e68 ">To configure custom components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d201234e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

## Create a Custom Tab

1. From the App Launcher, find and select the **Life Sciences Commercial** app.
2. Click **Admin Console**.
3. Select **Mobile** and then select **UI Settings**.
4. Click **New**.
5. Enter a display name for the custom UI component.
6. Enter a unique API name for the custom UI component.
7. For Mobile UI Type, select **Tab**.
8. Enter a display name for the custom tab.
9. For Tab Order, enter a number that determines the tab’s position on the mobile navigation menu.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The Tab Order you enter supersedes the tab order in the assigned app. For example, if Tab Order = 2, the custom tab appears as the second tab in the app, and all existing tabs shift to position 3 and beyond.
10. Select the profile that you want to assign this custom component to.
11. Select **Is Active** to make the component available on the mobile app.
12. Save your changes.

## Create a Static Resource Component

1. From the App Launcher, find and select the **Life Sciences Commercial** app.
2. Click **Admin Console**.
3. Select **Mobile** and then select **UI Settings**.
4. Click **New**.
5. Enter a display name for the static resource.
6. Enter a unique API name for the static resource.
7. For Mobile UI Type, select **Static Resource**.
8. For Resource Name, select one of these options:
    - To use an existing static resource, select **Select Static Resource**.
    - To create a static resource, select **New Static Resource**.
9. Select the profile you want to assign this custom component to.
10. Select **Is Active** to make this static resource available on the mobile app.
11. Save your changes.

## Assign Profiles to Custom UI Components

1. From the App Launcher, find and select the **Life Sciences Commercial** app.
2. Click **Admin Console**.
3. Select **Mobile** and then select **UI Settings**.
4. Select the custom components for which you want to assign a profile.
5. Click **Assign**.
6. On the Select Assignment window, select a profile.
7. Click **Submit**.