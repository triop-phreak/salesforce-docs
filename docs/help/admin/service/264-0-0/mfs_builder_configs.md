---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6ff3b4247fc0f4c1702d960eed660c3e6d0c827b9326308acf3bb81bf6e7cca
title: Work with a Configuration for the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_builder_configs.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_builder_configs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73b58a93face90d0f387bc3ac0d5898f28ac2ec44b28909304c6ad7bdaf04cae
description: After you create a custom configuration for the mobile app, you can easily change its style, function, or assignment.
products:
  - Field Service
release: "264"
---
# Work with a Configuration for the Field Service Mobile App

After you create a custom configuration for the mobile app, you can easily change its style, function, or assignment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158723e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158723e80 ">For admins to create and manage email templates and content in a builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158723e80 ">Customize application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158723e80 ">For mobile app users to customize using App Setup menu options:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158723e80 ">Custom applications for Field Service mobile</td>

          </tr>
        </tbody>
      </table>

## Edit Your Custom Tabs Configuration

Improve tabs to better suit your users’ needs.

1. From Setup, in the Quick Find box, enter Field Service Mobile App Builder, and then select **Field Service Mobile App Builder**.
2. In the App Configurations pane, click the dropdown next to the selected configuration, and then select **Edit App Configuration**.
    
    ![App configurations pane showing the Edit App Configuration selected from the dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_images_mber_edit_config.png)

This action opens the mobile app builder user interface where you can rename, reorder, delete, and add tabs.

## Edit the App Name

Change the app name to suit your needs or add clarity on its purpose.

1. From Setup, click the dropdown next to the selected configuration and select **Edit Basic Information**.
2. Edit the App Name field, and then click **Save**. You can't edit the API name.

## Assign Profiles to a Configuration

Choose who sees the custom configuration in their Field Service mobile app based on user preferences and needs.

1. Assign profiles from within Setup or in the mobile app builder user interface.
    
    1. From Setup, click the dropdown next to the selected configuration, and then select **Assign Profiles**.
    2. Select the profiles that can view your app configuration.
    3. If no conflicts exist, click **Assign**.
    4. If conflicts exist, click **Next**.
    5. Review the assignment changes you’re about to make. Take one of these actions.
    
    - Confirm that you want to override the current assignments and click **Override & Publish**.
    - To change the selected assignments, click **Cancel & Back**.
    - Assign profiles from the mobile app builder user interface.
2. In the App Configurations pane, click the app you want to open.
    
    1. Click **Publish**.
        
        The Publish button is available when the configuration is in a draft state (if it has never been published or when changes occurred since the last publish date).
    2. Select the profiles that can view your custom app configuration.
    3. If no conflicts exist, click **Assign**.
    4. If conflicts exist, click **Next**.
    5. Review the assignment changes you’re about to make. Take one of these actions.
    
    - Confirm that you want to override the current assignments and click **Override & Publish**.
    - To change the selected assignments, click **Cancel & Back**.

## Clone a Configuration

Make your work customizing configurations for multiple users go more quickly.

1. From Setup, click the dropdown next to the selected configuration, and then select **Clone**.
2. Edit the App Name field.
3. Edit the API Name field.
4. Click **Save**.

## Delete a Configuration

Remove unneeded custom configurations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note A configuration can’t be reinstated and after it’s deleted assigned profiles can no longer view the configuration.

1. From Setup, click the dropdown next to the selected configuration, and then select **Delete**.
2. Confirm and then click **Delete**.