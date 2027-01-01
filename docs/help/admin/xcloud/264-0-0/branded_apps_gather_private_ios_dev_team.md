---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16a87fe984577617949c7476e899913248b8765820b0f5e069e718d29f02f956
title: Record Your Apple Developer Team Account Info
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_gather_private_ios_dev_team.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_gather_private_ios_dev_team.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82f1f521861a3e27175cc21ec850937437a889088bc2da93634ab347c9e55220
description: Mobile Publisher needs your Apple developer team name and ID to distribute your branded app.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Record Your Apple Developer Team Account Info

Mobile Publisher needs your Apple developer team name and ID to distribute your branded app.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_important.png)

Important When prompted to "record" a value or ID, be sure to note the value or ID exactly as written, and save it for later. These values and IDs are needed for the final step of setting up public or private distribution for iOS.

1. Go to [https://developer.apple.com/account](https://developer.apple.com/account) and log in to your Apple Developer account.
2. Navigate to the **Membership** page.
3. Record the value in the **Team Name** field for use in a later step.
4. Go to [https://appstoreconnect.apple.com/login](https://appstoreconnect.apple.com/login) and log in to your App Store account.
5. Navigate to the **Users and Access** page.
6. Select the **Integrations** tab.
7. Select **App Store Connect API**, and then select the **Team Keys** tab. The Issuer ID appears. Record the Issuer ID for use in a later step
8. Create an API key.
    1. Click **+**.
    2. Name the key Mobile Publisher.
    3. In the Access field, select **App Manager**.
9. The newly generated key is called the Apple Private Key. Record the Key ID for use in a later step.
10. Refresh the webpage.
11. Hover over the **Apple Private Key** and download it. This key can only be downloaded at this time.