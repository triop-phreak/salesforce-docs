---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0a4cb9a4bb11da086cf562ac84af3d20d81812321df375676f74f0fe05251a3
title: Offline Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-management.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 225c0429e1d7692e2e0e04d1106ff30ea03cc0fae81c5a3b08a50ed13a50410f
products:
  - Mobile App
---
# Offline Management

Salesforce Mobile SDK provides two modules that help you store and synchronize data for offline use:

- SmartStore is an offline storage solution that saves encrypted Salesforce data to the device. It is built on SqlLite and uses SqlCipher to encrypt customer data. SmartStore can handle flexible, evolving data models. Unlike a traditional database, it allows records with varying shapes. Apps that use SmartStore define custom indexed tables, known as “soups”, to organize and manage their data. To populate soups, you use Mobile SDK APIs to request data from Salesforce endpoints, and then call SmartStore methods to upsert the returned records. SmartStore provides its own query language, Smart SQL, for retrieving data from the store. SmartStore also supports full text search and is available on native, hybrid, and React Native platforms.
- Mobile Sync provides a mechanism for easily synchronizing Salesforce records in the cloud with local records in SmartStore. Mobile Sync APIs call the Salesforce API on your behalf to retrieve or upsert Salesforce data and populate your SmartStore soups. When it’s time to upsert records to Salesforce, Mobile Sync gives you fine-grained control over the sync process. Mobile Sync uses SmartStore as its default data store.

For example, let’s say a sales agent on customer visits is traveling through areas with low internet connectivity. Your mobile app can:

- Use Mobile SDK REST APIs or the Mobile Sync `reSync()` method to preload customer data from the Salesforce cloud into SmartStore.
- During travel, save edits and updates to local SmartStore soups, regardless of the device’s connection status.
- When the device comes back online, or at predetermined intervals, use Mobile Sync APIs to sync data between the local store and the Salesforce cloud.

**important:** SmartSync Data Framework has been renamed “Salesforce Mobile Sync”. Accordingly, all code uses of “SmartSync” in the SDK have changed to “MobileSync”, and module names have changed as well. To upgrade from Mobile SDK 7.3 or earlier, update your existing projects to reflect these changes.

The name “SmartStore” does not change.
