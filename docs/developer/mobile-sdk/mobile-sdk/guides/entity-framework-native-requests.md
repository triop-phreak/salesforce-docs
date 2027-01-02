---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4c6551aa98264e2021cdcc2061253935e5463bf5aa0b6b4c92b37e412dfc202
title: Syncing Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-native-requests.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-native-requests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56795afa3f3477973e76035419f3562451b74b4dbc0d019dfeeedcd4e5b05123
products:
  - Mobile App
---
# Syncing Data

In native Mobile Sync apps, you can use the sync manager to sync data easily between the device and the Salesforce server. The sync manager provides methods for syncing “up”—from the device to the server—or “down”—from the server to the device.

All data requests in Mobile Sync apps are asynchronous. Asynchronous means that the sync method that you call returns the server response in a callback method or update block that you define.

Each sync up or sync down method returns a sync state object. This object contains the following information:

- Sync operation ID. You can check the progress of the operation at any time by passing this ID to the sync manager’s `getSyncStatus` method.
- Your sync parameters (soup name, target for sync down operations, options for sync up operations).
- Type of operation (up or down).
- Progress percentage (integer, 0–100).
- Total number of records in the transaction.
