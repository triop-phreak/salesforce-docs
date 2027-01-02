---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7aa6ca3a577b998fbfec94588da928c6c80d3e7764bc04a9f6205076773c6327
title: ClientManager Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-native-classes-clientmanager.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-native-classes-clientmanager.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c52a47d0b2efe02f84a130de5ede1f62196dc76473acfbc31459906ef026ec0c
products:
  - Mobile App
---
# ClientManager Class

`ClientManager` works with the Android `AccountManager` class to manage user accounts. More importantly for apps, it provides access to `RestClient` instances through two methods:

- `getRestClient()`
- `peekRestClient()`

The `getRestClient()` method asynchronously creates a `RestClient` instance for querying Salesforce data. Asynchronous in this case means that this method is intended for use on UI threads. The `peekRestClient()` method creates a `RestClient` instance synchronously, for use in non-UI contexts.

Once you get the `RestClient` instance, you can use it to send REST API calls to Salesforce.
