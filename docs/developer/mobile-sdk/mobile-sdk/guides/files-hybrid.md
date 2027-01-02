---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d84440b7f9aac824bf95fddae6876be3f75d46bb1c814a90de2376621fc61847
title: Using Files in Hybrid Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/files-hybrid.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/files-hybrid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8564bdad5e24fc6084c796b58c9237d915a470ee0b81de7c2c2ec6f5630b647b
products:
  - Mobile App
---
# Using Files in Hybrid Apps

Hybrid file request wrappers reside in the [`force+files.js`](https://github.com/forcedotcom/SalesforceMobileSDK-Shared/tree/master/libs/force%2Bfiles.js) JavaScript library. When using the hybrid functions, you pass in a callback function that receives and handles the server response. You also pass in a function to handle errors.

To simplify the code, you can use the `mobilesync.js` and `force.js` libraries to build your HTML app. The [FileExplorer](https://github.com/forcedotcom/SalesforceMobileSDK-Shared/tree/master/samples/fileexplorer) sample app in the [github.com/forcedotcom/SalesforceMobileSDK-Shared](https://github.com/forcedotcom/SalesforceMobileSDK-Shared) repo demonstrates this setup.

**note:** Mobile SDK does not support file uploads in hybrid apps.


