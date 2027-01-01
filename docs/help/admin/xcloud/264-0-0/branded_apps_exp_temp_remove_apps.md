---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11e7341e516a111090b1ed2d0ade6c888746aa38f19d69f2713c5774cec7c056
title: Temporarily Remove Mobile Publisher Apps from Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_temp_remove_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_temp_remove_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d751f93cbd16d273b67ed072e56f7a584de3b6457736cff6bbc517572b7f6cc
description: When an app has been delisted or temporarily removed from sale, current users aren’t affected. However, new users can’t search or download the delisted app.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Temporarily Remove Mobile Publisher Apps from Sale

When an app has been delisted or temporarily removed from sale, current users aren’t affected. However, new users can’t search or download the delisted app.

The delisted apps can be added back for sale, and aren’t deleted from the respective app stores.

Apple

Log in to your App Store Connect account to delist or temporarily remove an app from sale.

1. From My Apps, select the app that you want to remove. The page opens with the App Store tab selected.
2. In the sidebar under General, click **App Information**.
3. Scroll to the Additional Information section, then click **Remove App**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note If you don’t see Remove App, make sure that you’re an Account Holder or Admin and that your app is in a state that allows removal.
4. In the dialog that appears, click **Remove**.

The app can still be accessed by going to the upper right dropdown menu where it shows All Statuses and switching it to Removed Apps.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important When an app is delisted or removed from sale, the App Store Name becomes available to other Developers to use. If the app name you used is no longer available, the app can’t be restored. If another app is preventing you from using your trademark as an app name on the App Store, you can submit a claim with Apple here: [App Name Dispute](https://www.apple.com/legal/internet-services/itunes/appnamenotices/).

Google

Log in to your Google Play Console to delist or temporarily remove an app from sale.

1. Open the Play Console.
2. Select the app you want to remove.
3. Go to **Release** | **Setup** | **Advanced settings**.
4. On the App Availability tab, select **Unpublish**.

#### See Also

- [_App Store Connect Help_: Remove an app from the App Store](https://help.apple.com/app-store-connect/en.lproj/static.html#dev7013b314c)
- [_Play Console Help_: Update or unpublish your app](https://support.google.com/googleplay/android-developer/answer/9859350?hl=en)