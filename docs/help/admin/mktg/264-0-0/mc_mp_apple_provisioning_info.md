---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16405709e10f592a59b86e003cdf85df914801981ce58094f1533ac60c9cd8cd
title: Obtain Required Items from Apple to Send iOS Push Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_apple_provisioning_info.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_apple_provisioning_info.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c6a759c63e8772f497542ab76c29208b70993bad6e1b2897c4eac154868193b
description: To send iOS push notifications, you need an APNs authentication token signing key, or Auth Key, a Key ID, Bundle ID, and Team ID. Check out how to obtain these items from Apple.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Obtain Required Items from Apple to Send iOS Push Notifications

To send iOS push notifications, you need an APNs authentication token signing key, or Auth Key, a Key ID, Bundle ID, and Team ID. Check out how to obtain these items from Apple.

To create an APNs Auth Key:

1. Log in to your developer account on the [iOS Provisioning Portal](https://idmsa.apple.com/IDMSWebAuth/login?appIdKey=891bd3417a7776362562d2197f89480a8547b108fd934911bcbea0110d07f757&path=%2Faccount%2F&rv=1).
2. Click **Certificates, Identifiers & Profiles**.
3. In the left sidebar menu, select **Keys**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note Make sure that you have permissions to create Keys in your Apple Developer account.
4. Click **+** in the top-left corner.
5. Enter a Key Name, and select **Apple Push Notification Service (APNs)**.
6. Select **Continue** and complete the flow.
7. After your Key is successfully created, download it and copy your 10-character Key ID.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note Do not rename or modify the .p8 file or the Key ID.
8. Save both of these values in a secure place before uploading them in MobilePush Administration.

To obtain your Bundle ID and Team ID from Apple:

- Go to the [Apple Developer Center](https://idmsa.apple.com/IDMSWebAuth/signin?appIdKey=891bd3417a7776362562d2197f89480a8547b108fd934911bcbea0110d07f757&path=%2Faccount%2F&rv=1).
- Click **Certificates, Identifiers & Profiles**.
- Click **Identifiers**.
- Review the list of App IDs associated with your account and click the App ID that you want to use in MobilePush.
- To find the Bundle ID and Team ID, review the details.