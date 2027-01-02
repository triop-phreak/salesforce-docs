---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 169fa7ce46ebd2dabcc19f87811f41306f7335d536fdbc819b4b530f533bd788
title: RestClient Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-native-classes-restclient.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-native-classes-restclient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4097d9bf40ae746f9e12d3ab1dbbae61cbde1cfa2e220a162a292243fc986163
products:
  - Mobile App
---
# RestClient Class

As its name implies, the `RestClient` class is an Android app’s liaison to the Salesforce REST API.

You don’t explicitly create new instances of the `RestClient` class. Instead, you use the `ClientManager` factory class to obtain a `RestClient` instance. Once you get the `RestClient` instance, you can use it to send REST API calls to Salesforce. The method you call depends on whether you’re calling from a UI context. See [ClientManager Class](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-native-classes-clientmanager.md).

Use the following `RestClient` methods to send REST requests:

- `sendAsync()`—Call this method if you obtained your `RestClient` instance by calling `ClientManager.getRestClient()`.
- `sendSync()`—Call this method if you obtained your `RestClient` instance by calling `ClientManager.peekRestClient()`.

## sendSync() Method

You can choose from three overloads of `RestClient.sendSync()`, depending on the degree of information you can provide for the request.

## sendAsync() Method

The `RestClient.sendAsync()` method wraps your `RestRequest` object in a new instance of the `OkHttpClient` `Call` class. It then adds the `Call` object to the request queue and returns that object.

Tocancel a request while it’s pending, call `cancel()` on the `Call` object. To access the underlying request queue object, use the `OkHttpClient` class. See examples at [Managing the Request Queue](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/files-android-managing.md).
