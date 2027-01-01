---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 357b1979a989dba0b2fa360219aa99aa1d6aa470a219cb72292d33acdb8b08c4
title: Record Your Apple Developer Team Account Info
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_gather_ios_dev_team.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_gather_ios_dev_team.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15a3bf70916c85340b1230337740a9dfc14f093cbb7c2f30df343a61c477710f
description: Mobile Publisher needs your Apple developer team name and ID to distribute your branded app.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Record Your Apple Developer Team Account Info

Mobile Publisher needs your Apple developer team name and ID to distribute your branded app.

When prompted to "record" a value or ID, note the value or ID exactly as written and save it for later. You need these values and IDs for the final step of setting up iOS distribution.

1. Go to [https://developer.apple.com/account](https://developer.apple.com/account) and log in to your Apple Developer account.
2. Go to the **Membership** page.
3. Record the value in the **Team Name** field for use in a later step.
4. Go to [App Store Connect](https://appstoreconnect.apple.com/login) and log in to your App Store account.
5. Go to the **Users and Access** page.
6. Select the **Integrations** tab.
7. Select **App Store Connect API**, and then select the **Team Keys** tab. The Issuer ID appears. Record the Issuer ID for use in a later step
8. Create an API key.
    1. Click **+**.
    2. Name the key Mobile Publisher.
    3. In the Access field, select **App Manager**.
9. The newly generated key is the Apple Private Key. Record the Key ID for use in a later step.
10. Refresh the webpage.
11. Hover over the **Apple Private Key** and download it. This key can only be downloaded at this time.