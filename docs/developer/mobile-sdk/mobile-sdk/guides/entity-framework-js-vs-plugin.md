---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b6a39f36ca75e273744ed9acda9af7d6ec842877864975231027eb4d1971cf3
title: Which Hybrid Version of Mobile Sync Should I Use?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-js-vs-plugin.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-js-vs-plugin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c22e05dd86d36b2fbc6859d0eee7c854b0b280fceb2aac11780703ae5dae9702
products:
  - Mobile App
---
# Which Hybrid Version of Mobile Sync Should I Use?

The file `mobilesync.js`—the JavaScript version of Mobile Sync—and native Mobile Sync—available to hybrid apps through a Cordova plug-in—share a name, but they offer different advantages.

`mobilesync.js` is built on backbone.js and gives you easy-to-use model objects to represent single records or collections of records. It also provides convenient fetch, save, and delete methods. However, it doesn't give you true sync down and sync up functionality. Fetching records with an SObjectCollection is similar to the plug-in’s `syncDown` method, but it deposits all the retrieved objects in memory. For that reason, it's not the best choice for moving large data sets. Furthermore, you’re required to implement the sync up functionality yourself. The AccountEditor sample app demonstrates a typical JavaScript `syncUp()` implementation.

Native Mobile Sync doesn't return model objects, but it provides robust `syncUp` and `syncDown` methods for moving large data sets to and from the server.

You can also use the two libraries together. For example, you can set up a `Force.StoreCache` with `mobilesync.js`, sync data into it using the Mobile Sync plug-in, and then call fetch or save using `mobilesync.js`. You can then sync up from the same cache using the Mobile Sync plug-in, and it all works.

Both libraries provide the means to define your own custom endpoints, so which do you choose? The following guidelines can help you decide:

- Use custom endpoints from `mobilesync.js` if you want to talk to the server directly for saving or fetching data with JavaScript.
- If you talk only to SmartStore and get data into SmartStore using the Mobile Sync plug-in and then you don't need the custom endpoints in `mobilesync.js`. However, you must define native custom targets.

**note:** `mobilesync.js` uses promises internally.

Mobile SDK promised-based APIs include:

- `force+promise.js`
- The `smartstoreclient` Cordova plugin (`com.salesforce.plugin.smartstore.client`)
- `mobilesync.js`
