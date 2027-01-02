---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ef460448e331de113cffb72eab363fdb2e35ec851c1341f30e4fd507021c0d8
title: Push Notifications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-android-sdk/v1.5.0/push-notifications.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/push-notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e9abac1a29adfd3b1e0a2a904d3fd9ac12ef6aae3d7f2a86a8667e2039c2a0a
products:
  - Salesforce Personalization
---
# Push Notifications

Marketing Cloud Personalization supports Push Notification campaigns for Android apps using [Firebase Cloud Messaging (FCM)](https://firebase.google.com/docs/cloud-messaging/).

## Adding Your Firebase Cloud Messaging Credentials to Personalization

If you'd like to use Personalization to send push notifications to your app via FCM, you'll need to provide an FCM private key JSON file. To obtain your FCM private key JSON file and then add it to Personalization, do the following.

1. Open your Firebase Cloud Messaging console for your app.
2. Navigate to **Project Overview** > **Project settings** > **Cloud Messaging**.
3. Click **Manage Service Accounts**.
4. Click **+ CREATE SERVICE ACCOUNT**.

   **note:** The default service account is assigned the [Firebase Admin SDK Administrator Service Agent role](https://gcp.permissions.cloud/predefinedroles/firebase.sdkAdminServiceAgent) that provides more access than necessary. To limit access and enhance security, we recommend creating a service account with only the [Firebase Cloud Messaging API Admin](https://gcp.permissions.cloud/predefinedroles/firebasecloudmessaging.admin) role.

5. Provide appropriate values for **Service account name**, **Service account ID**, and **Service account description**.
6. Click **CREATE AND CONTINUE**.
7. Under **Select a role**, search for and select the **Firebase Cloud Messaging API Admin** role. This role includes the `cloudmessaging.messages.create` permission, which is the only "write" permission required.
8. Click **CONTINUE**.
9. Optionally, grant users access to this service account.
10. Click **DONE**.
11. Under the **Actions** column for the newly-created service account, click **Manage keys**.
12. Click **ADD KEY** > **Create new key**.
13. Select **JSON** as the **Key type** and click **CREATE**. The private key JSON file is now saved to our computer. Ensure that you've stored the files appropriately and click **CLOSE**.
14. Log in to the Personalization UI and select the **Dataset**.
15. From the left-hand menu, click **Mobile** > your app > **Mobile Push Setup**.
16. Under **Firebase Cloud Messaging (FCM)**, upload your private key JSON file.
17. Click **Save**.

## Setting Up Your App to Use Firebase

To set up your app to use Firebase Cloud Messaging, do the following.

- Set up your app to use Firebase Cloud Messaging by following the instructions on [Set up a Firebase Cloud Messaging client app on Android](https://firebase.google.com/docs/cloud-messaging/android/client).
- To allow the collecting and sending of users' Firebase tokens to Personalization, your app must opt-in to Personalization push notification campaigns. For more information, see [`usePushNotifications`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/clientconfiguration.md#usepushnotifications). For example code, refer to the [`Evergage`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md) class documentation.
- Your app must call `setFirebaseToken` as described in the [`setFirebaseToken`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#setfirebasetoken) method documentation.

**Additional Details**

- You can only send push notifications to the most recent user. For more information, see [`setUserId`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/api-reference/evergage.md#setuserid).
- Personalization automatically tracks clicks and opens from Firebase notifications under typical circumstances. However, when the app receives push notifications while foregrounded, if you decide to display custom content or launch an Activity with a `launchMode` other than `standard`, you can ensure accurate campaign click tracking by following the instructions in the method documentation for [`trackClickthrough(Intent)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Capi-reference/context.md#trackclickthrough(intent)>) and [`trackClickthrough(Map)`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/%3Capi-reference/context.md#trackclickthrough(map)>).

## Next

- For campaign-authoring guidance, see [Push Campaign Best Practices](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/push-campaign-best-practices-android.md).
- For information on testing your campaigns, see the [Testing](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/testing.md) guide.
- To set up mobile data campaigns for your app, see [Mobile Data Campaigns](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-android-sdk/mobile-data-campaigns.md).
