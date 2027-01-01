---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b24106d392591d1f1409cea2327c9a2af6db33bd160f2e7a0e67570657a14ec8
title: Work with an App Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_mobile_builder_work_with_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_mobile_builder_work_with_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd3da648ddfa0884bbcd71969010243acb6ed9bbd8a7652361b1577a56c481ad
description: After you create an app configuration, you can easily change its style, function, or assignment.
products:
  - Sales Cloud
  - Mobile App
release: "264"
---
# Work with an App Configuration

After you create an app configuration, you can easily change its style, function, or assignment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Seller-Focused Mobile Experience is available in: Salesforce Mobile App for Android and iOS on phones and tablets in all editions, except <strong>Database.com</strong>.</td></tr></tbody></table>

From Setup, in the Quick Find box, enter Mobile Builder for Seller-Focused Experience, and then select Mobile Builder for Seller-Focused Experience.

In the App Configurations pane, click the dropdown next to the selected configuration, and then select the menu option you need.

![The app configuration screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_mobile_app-264-0-0-production-enus/8da02f29-7456-4c66-aa4e-a3760c94ff13/sales_mobile_app/images/app_config.png)

## Edit an App Configuration

You can add, modify, and delete object configurations in your app.

From the App Configurations page in Setup, click the dropdown next to the selected configuration and select **Edit App Configuration**.

The Object Configuration page opens.

## Edit an App Name

Change the app name to suit your needs or add clarity on its purpose.

1. From the App Configurations page in Setup, click the dropdown next to the selected configuration and select **Edit Basic Information**.
    
    A dialog box opens.
2. Edit the App Name field, and then click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_mobile_app-264-0-0-production-enus/8da02f29-7456-4c66-aa4e-a3760c94ff13/images/icon_note.png)

Note You can’t edit the API name.

## Assign Profiles to a Configuration

Choose who sees the custom configuration in the Seller-Focused Mobile Experience based on user preferences and needs.

1. From Setup, click the dropdown next to the selected configuration, and then select **Assign Profiles**.
2. Select the profiles that can view your app configuration.
3. If no conflicts exist, click **Assign**. If conflicts exist, click **Next**.
    1. Review the assignment changes you’re about to make.
    2. Take one of these actions. Confirm that you want to override the current assignments and click **Override & Publish**. To change the selected assignments, click **Cancel & Back**.

## Clone a Configuration

Make your work customizing configurations for multiple users go more quickly.

1. From Setup, click the dropdown next to the selected configuration, and then select **Clone**.
2. Edit the App Name field.
3. Edit the API Name field.
4. Click **Save**.

## Delete a Configuration

Remove unneeded custom configurations.

1. Click the dropdown menu next to the configuration you want to delete.
2. Select **Delete**. A warning modal appears. To delete the configuration, click **Delete**.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_mobile_app-264-0-0-production-enus/8da02f29-7456-4c66-aa4e-a3760c94ff13/images/icon_warning.png)

Warning A configuration can’t be reinstated and after it’s deleted, assigned profiles can no longer view the configuration.