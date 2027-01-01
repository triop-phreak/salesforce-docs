---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45c8caeab1ab2900cb018f65192bd441ccb1e3f37fa84d4d08c621506b1cbae0
title: Work with an App Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_mobile_home_builder_work_with_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_mobile_home_builder_work_with_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b78292acb09cc0a0b8e72d2ecd83c369d3e315b6b131885a8acc5db36ae1a91a
description: After you create an app configuration, you can easily change its style, function, or assignment.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Work with an App Configuration

After you create an app configuration, you can easily change its style, function, or assignment.

From Setup, in the Quick Find box, enter Mobile Builder, and then select **Mobile Builder for Salesforce App Home**.

In the App Configurations pane, click the menu next to the selected configuration, and then select the menu option you want.

## Edit an App Name

Change the app name to suit your needs or add clarity on its purpose.

1. From the App Configurations page in Setup, click the dropdown next to the selected configuration and select **Edit Basic Information**.
2. A dialog box opens. Edit the App Name field, and then click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_note.png)

Note

You can't edit the API name.

## Assign Profiles to a Configuration

Choose who sees the custom configuration in the Salesforce Mobile App based on user preferences and needs.

1. From Setup, click the dropdown next to the selected configuration, and then select **Assign Profiles**.
2. Select the profiles that can view your app configuration.
3. If no conflicts exist, click **Assign** to continue.
4. If the profiles you selected are already assigned to a different configuration, a conflict message appears. Click **Next** to proceed to conflict resolution.
5. If conflicts exist, review the assignment changes. A conflict occurs when a profile is already assigned to another configuration. Only one configuration can be assigned to a profile at a time.
6. Choose how to resolve the conflicts:
7. Click **Override & Publish** to reassign the profiles from their current configuration to this new configuration. Users with these profiles immediately see the new configuration the next time they open the Salesforce Mobile App.
8. Click **Cancel & Back** to return and modify your profile selections.

## Clone a Configuration

Make your work customizing configurations for multiple users go more quickly.

1. From Setup, click the dropdown next to the selected configuration, and then select **Clone**.
2. Edit the App Name field.
3. Edit the API Name field.
4. Click **Save**.

## Delete a Configuration

Remove unneeded custom configurations.

1. Click the menu next to the configuration you want to delete.
2. Select **Delete**. A warning modal appears.
3. To delete the configuration, click **Delete**.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_warning.png)

Warning

A configuration can't be reinstated and after it's deleted, assigned profiles can no longer view the configuration.