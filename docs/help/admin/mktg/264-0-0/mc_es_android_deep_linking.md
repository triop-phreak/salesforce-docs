---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a405a92a661546f19bf8ae8a6220f3561a6a15953d40b46f36c5b265b3b5dd94
title: Android Deep Link Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_android_deep_linking.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_android_deep_linking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 290b8457395b7f376f9e55a1d8e73b7e3d5ff0716914e5ac9c55f9e26bbc2e17
description: In Marketing Cloud Engagement, you can access Android asset link setup and upload a JSON file to meet the Trusted Domain requirements for Web Intent Resolution.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Android Deep Link Setup

In Marketing Cloud Engagement, you can access Android asset link setup and upload a JSON file to meet the Trusted Domain requirements for Web Intent Resolution.

Any URL in the email that isn't registered with a trusted domain resolves to the mobile browser instead of the mobile app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note Don't duplicate the stored assetlinks.json file in Engagement that's already hosted on other domains. With Google digital asset link specification you can reference your existing assetlinks.json file on your private domain.

1. From Setup, navigate to **Platform Tools**\>**Feature Settings**\>**Email Studio**\>**Deep-Linking Applications**.
2. To upload your assetlinks.json file, click **Browse**.
3. Save your work.
4. View your assetlinks.json file hosted at your click domain URL by visiting the Endpoint. Use the copy icon and paste the URL directly into your browser.
5. If you make changes, use the dropdown menu to replace or delete the file.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)
    
    Note Allow 10 minutes for the file to deploy to your endpoint.