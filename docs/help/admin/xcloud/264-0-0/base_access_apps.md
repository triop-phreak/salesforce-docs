---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7c2c6d27b19c9868daa3f475d38105f514a190e9996fe70fa60d5b8a5b72366
title: Give Users Access to the Home App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/base_access_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.base_access_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63ba3886a251ac0ecd4152dc40593e7116bd0186861194228a6b82eabf5da53f
description: Grant access to the Home app. To streamline navigation, we recommend you also turn on vertical navigation settings.
products:
  - Cross Cloud
release: "264"
---
# Give Users Access to the Home App

Grant access to the Home app. To streamline navigation, we recommend you also turn on vertical navigation settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=xcloud.base_editions.htm&amp;release=264.0.0&amp;type=5" title="Salesforce Foundations is included in supported editions of select Salesforce Clouds. This topic provides information about the editions and Clouds that support Foundations.">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2261e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2261e38 ">To edit app visibility settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2261e38 ">Manage Profiles and Permission Sets</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-base-264-0-0-production-enus/3254a0bc-4b3d-4c4a-9d98-9ce415bf7863/images/icon_note.png)

Note If you prefer managing app access with profiles, assign the Home app from profile settings. Assign the Home app as the default app for a cross-app view.

1. From Setup, in the Quick Find box, enter and select **Salesforce Foundations**.
2. Under Foundations Apps, turn on the Foundations Home App.
3. From Setup, in the Quick Find box, enter Manager, and then select **App Manager**.
4. Click the action menu next to the Home app (developer name: EasyHome), and then select **Edit**.
5. From the User Profiles tab, select the user profiles you want to grant access to the app and save.

#### See Also

- [View and Edit Assigned Apps in Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_assigning_apps.htm&type=5&language=en_US)
- [Simplified Navigation and Easy Access to Important Tasks](https://help.salesforce.com/s/articleView?id=xcloud.base_easy_access.htm&release=264.0.0&type=5 "Salesforce Foundations navigation makes it simpler and faster to find the information and tasks you need. It’s important that you understand some key differences between standard Salesforce navigation and Salesforce Foundations navigation.")
- [Turn On the Vertical Navigation Bar](https://help.salesforce.com/s/articleView?id=xcloud.base_vertical_nav.htm&release=264.0.0&type=5 "Get to your favorite apps seamlessly with the vertical navigation bar. After you turn it on, all users can customize the apps included in the navigation bar, open apps without refreshing the page, and access App Launcher from the More button.")