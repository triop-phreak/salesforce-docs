---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f0b5851b91434b7deff2639fdbe74604f8be8f093fc386b4dfa6efa02ef0d71
title: Register Salesforce Bundle ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_exp_ios_register_bundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_ios_register_bundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f56ab7f9c1705f5e44dffa4586b908dfc6f153c27e936142508846b8a79f3ed2
description: Register your Salesforce bundle ID with your Apple developer account.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Register Salesforce Bundle ID

Register your Salesforce bundle ID with your Apple developer account.

1. To register your Salesforce Bundle ID, go to [https://developer.apple.com/account](https://developer.apple.com/account) and log into your developer account.
2. Click **Certificates, IDs & Profiles**, then click **Identifiers**.
3. To register a new ID, click **+**, then select **App IDs**.
4. On the Select a type page, click **App**.
5. Enter Salesforce Mobile Publisher for the description.
6. Select the App ID prefix.
    1. If you see **Prefix Listed (Team ID)** without a dropdown in the App ID Prefix section, your App ID Prefix is set.
    2. If you see **Prefix Listed** in the App ID Prefix section with a dropdown to the right, select the App ID Prefix with **(Team ID)** listed next to it from the dropdown.
7. For the **Bundle ID**, enter the value of the Store Identifier field in your app's Setup for Mobile Publisher project.
8. Click **Continue**.
9. Click **Register**.
10. Click **Done**.