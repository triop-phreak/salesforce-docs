---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44b9ee27e514e4e079bec38be3b1d15bd18f4550c878d6c2117a03e21a77ec98
title: Add Provisioning Info to Your App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_provisioning_info.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_provisioning_info.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03c0c8bfbee5e77a26ff3f2b65c76d5889110a0aecfc4d874eb7ce8f0521cbc7
description: To connect your mobile app to the correct Marketing Cloud Engagement account, add the provisioning information to the MobilePush app.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Add Provisioning Info to Your App

To connect your mobile app to the correct Marketing Cloud Engagement account, add the provisioning information to the MobilePush app.

1. In the app switcher, hover over your name and click **Setup**.
2. Search for MobilePush.
3. To select the app to update, click the arrow by the app and select **Settings**.
4. You can update existing fields such as name, description, or the icon that represents your app.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note The uploaded icon is displayed only in the Marketing Cloud UI and message previews. The icon for your app notifications isn't changed.
5. The required app endpoint is automatically generated. Copy the app endpoint into your project using the latest [Android](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_android.html) or [iOS](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_integrate_ios.html) SDK.
6. Enter Sending Services credentials:
    - For iOS .p8 Auth Key:
        
        - Select the environment that your application is registered to send push notifications. Select either **Production** or **Development**.
        - Obtain [these identifiers](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_apple_provisioning_info.htm&release=264.0.0&type=5 "To send iOS push notifications, you need an APNs authentication token signing key, or Auth Key, a Key ID, Bundle ID, and Team ID. Check out how to obtain these items from Apple.") from the [iOS Provisioning Portal](https://idmsa.apple.com/IDMSWebAuth/signin?appIdKey=891bd3417a7776362562d2197f89480a8547b108fd934911bcbea0110d07f757&path=%2Faccount%2F&rv=1):
            - Auth Key: unmodified .p8 file
            - Key ID: 10-character key ID associated with the .p8 file
            - Team ID: 10-character Team ID associated with your Apple developer account
            - App Bundle ID: ID for the app you’re using with MobilePush
        - Upload all four credentials in MobilePush Administration.
            
            ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_tip.png)
            
            Tip You can use the same Auth Key, Key ID, and Team ID for multiple MobilePush apps, but your Bundle ID must be unique.
        - Save your changes.
    - For iOS .p12 certificates:
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
        
        Note When APNs certificates expire for a specific app, MobilePush prevents you from creating and sending messages through that app. MobilePush also prevents selecting a message to use in Journey Builder or Automation Studio. If your app is provisioned with iOS and Android, sends to Android devices through apps with expired APNs certificates aren’t affected.
        
        - In the APNs Client field, click **Choose File** and upload the APNs certificate provided when you created your app in the [iOS Provisioning Portal](https://idmsa.apple.com/IDMSWebAuth/signin?appIdKey=891bd3417a7776362562d2197f89480a8547b108fd934911bcbea0110d07f757&path=%2Faccount%2F&rv=1).
        - Enter the APNs certificate password, if applicable.
        - Enter the **Bundle ID**.
        - Save your changes.
    - For Android:
        
        Under **Android Sending**, click **Choose File** and upload the Firebase Service Account JSON file downloaded from your Firebase Console.
7. Enter or update optional settings.
8. After you populate the required fields for all applicable application platforms, click **Save**.
9. Review the information you provided and check for any potential errors.
10. Click **Finish**.

The MobilePush Setup page shows a message that the process is completed successfully with a summary of your app information.

- **[Obtain Required Items from Apple to Send iOS Push Notifications](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_apple_provisioning_info.htm&release=264.0.0&type=5)**  
    To send iOS push notifications, you need an APNs authentication token signing key, or Auth Key, a Key ID, Bundle ID, and Team ID. Check out how to obtain these items from Apple.