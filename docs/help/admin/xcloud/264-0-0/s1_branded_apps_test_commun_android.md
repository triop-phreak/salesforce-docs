---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7087adf985c48716138d98269f214ada3c507385738c2c3a454277d1434ac6e7
title: Switch Between Testing Modes in the Experience Cloud App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/s1_branded_apps_test_commun_android.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_test_commun_android.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a94512144d45a32f2fd613464bbf37bf29ea34e154bf231d0db8d5dc587e0fd9
description: You can quickly switch between testing Production, Sandbox, and Custom Experience Cloud sites for both iOS and Android.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Switch Between Testing Modes in the Experience Cloud App

You can quickly switch between testing Production, Sandbox, and Custom Experience Cloud sites for both iOS and Android.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13450e85">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13450e85 ">To create and modify a Mobile Publisher project:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13450e85 ">Manage mySalesforce Apps</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13450e85 ">To create and modify a site:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13450e85 ">Create and Set Up Experiences</td>

        </tr>
      </tbody>
    </table>

iOS

1. To refresh the app menu, launch and then quit your Mobile Publisher for Experience Cloud app.
2. From your device home screen, long press and hold your branded app icon to bring up the menu.
    
    ![Swtich experience cloud site](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_commun_ios_long_press.png)
3. Tap **Switch Experience Cloud Site**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)
    
    Important
    
    To ensure that the **Switch Experience Cloud Site** option is available, make sure the **Sandbox Site** field in your Mobile Publisher UI Setup page contains your sandbox URL.
    
    ![UI screenshot showing the sandbox site field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/sandbox_site_field.png)
    
    If you want to remove the **Switch Experience Cloud Site** option from the context menu, leave the **Sandbox Site** field blank.
4. Select your Sandbox site and tap **Done**.
    
    ![Switch Experience cloud site](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_commun_ios_sandbox.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note If you want to add a custom Experience Cloud site, tap **Add Experience Site** and provide the login URL.

Android

1. To refresh the app menu, launch and then quit your Mobile Publisher for Experience Cloud app.
2. To bring up the menu from your device home screen, long press and hold your branded app icon.
    
    ![Long Press Menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_commun_android_long_press.png)
3. Tap **Switch Site**.
4. To select the Experience Cloud site you want to test, press the dropdown arrow.
5. After you’ve selected the site you want to test, tap **Switch**.
    
    ![Switch Community Android](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_commun_android_switcher_1.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note If you want to add a custom Experience Cloud site, tap **Custom** and provide the login URL.