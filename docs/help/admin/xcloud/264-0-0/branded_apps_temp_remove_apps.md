---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3930d0531796bc1232230ac1d20cd671e78b98121b48dccc9d68b52c4923d606
title: Temporarily Remove Mobile Publisher Apps from Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_temp_remove_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_temp_remove_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f4c73493cb9782f8e89deac96e2bdc5a52c4eb3377bfe657b82f3e6705f17cc
description: When an app has been delisted or temporarily removed from sale, current users aren’t affected. However, new users can’t search or download the delisted app.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Temporarily Remove Mobile Publisher Apps from Sale

When an app has been delisted or temporarily removed from sale, current users aren’t affected. However, new users can’t search or download the delisted app.

The delisted apps can be added back for sale, and aren’t deleted from the respective app stores.

For Apple apps, log in to your App Store Connect account to delist or temporarily remove an app from sale.

1. From My Apps, select the app that you want to remove. The page opens with the App Store tab selected.
2. In the sidebar under General, click **App Information**.
3. Scroll to the Additional Information section, then click **Remove App**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_note.png)
    
    Note If you don’t see Remove App, make sure that you’re an Account Holder or Admin and that your app is in a state that allows removal.
4. In the dialog that appears, click **Remove**.

The app can still be accessed by going to the upper right dropdown menu where it shows All Statuses and switching it to Removed Apps.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_important.png)

Important When an app is delisted or removed from sale, the App Store Name becomes available to other Developers to use. If the app name you used is no longer available, the app can’t be restored. If another app is preventing you from using your trademark as an app name on the App Store, you can submit a claim with Apple here: [App Name Dispute](https://www.apple.com/legal/internet-services/itunes/appnamenotices/).

#### See Also

- [_App Store Connect Help_: Remove an app from the App Store](https://help.apple.com/app-store-connect/en.lproj/static.html#dev7013b314c)
- [_Play Console Help_: Update or unpublish your app](https://support.google.com/googleplay/android-developer/answer/9859350?hl=en)

## Google Apps

Log in to your Google Play Console to delist or temporarily remove an app from sale.

1. Open the Play Console.
2. Select the app you want to remove.
3. Go to **Release** | **Setup** | **Advanced settings**.
4. On the App Availability tab, select **Unpublish**.