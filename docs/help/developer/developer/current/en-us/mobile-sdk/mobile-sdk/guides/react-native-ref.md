---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36840bab0097d80074d454767e1bb4991bba9efead3e160beda0e4e771a57c7a
title: Mobile SDK Native Modules for React Native Apps
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/react-native-ref.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/react-native-ref.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ec8e8312bcb3cf5469484d8d69b65e5a37fdb0e8a794d87251775aecc088057
products:
  - Mobile App
---
# Mobile SDK Native Modules for React Native Apps

Mobile SDK provides native modules for React Native that serve as JavaScript bridges to native Mobile SDK functionality.

## OAuth

The OAuth bridge is similar to the OAuth plugin for Cordova.

### Usage


```javascript
import { oauth } from 'react-native-force';
```

#### Types and Methods

See [react.force.oauth.ts](https://github.com/forcedotcom/SalesforceMobileSDK-ReactNative/tree/v14.0.0/src/react.force.oauth.ts) in the SalesforceMobileSDK-ReactNative GitHub repo.

## Network

The Network bridge is similar to the force.js library for hybrid apps.

### Usage


```javascript
import { net } from 'react-native-force';
```

#### Types and Methods

See [react.force.net.ts](https://github.com/forcedotcom/SalesforceMobileSDK-ReactNative/tree/v14.0.0/src/react.force.net.ts) in the SalesforceMobileSDK-ReactNative GitHub repo.

#### Collections API (SDK 14.0)

The `net` module (also exported as `forceClient`) adds five methods that wrap the Salesforce Collections API and operate on up to 2,000 records per call:

| Method                                                            | Description                                                                 |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `collectionCreate(objectType, records, successCB, errorCB)`       | Create up to 2,000 records in a single request.                             |
| `collectionUpdate(objectType, records, successCB, errorCB)`       | Update up to 2,000 records in a single request.                             |
| `collectionUpsert(objectType, records, successCB, errorCB)`       | Upsert up to 2,000 records in a single request.                             |
| `collectionRetrieve(objectType, ids, fields, successCB, errorCB)` | Retrieve up to 2,000 records by ID, optionally limiting to specific fields. |
| `collectionDelete(objectType, ids, successCB, errorCB)`           | Delete up to 2,000 records in a single request.                             |

## SmartStore

The SmartStore bridge is similar to the SmartStore plugin for Cordova. Unlike the plugin, however, first arguments aren’t optional in React Native.

### Usage


```javascript
import { smartstore } from 'react-native-force';
```

#### Types and Methods

See [react.force.smartstore.ts](https://github.com/forcedotcom/SalesforceMobileSDK-ReactNative/tree/v14.0.0/src/react.force.smartstore.ts) in the SalesforceMobileSDK-ReactNative GitHub repo.

## Mobile Sync

The Mobile Sync bridge is similar to the Mobile Sync plugin for Cordova. Unlike the plugin, however, first arguments aren’t optional in React Native.

### Usage


```javascript
import { mobilesync } from 'react-native-force';
```

#### Types and Methods

See [react.force.mobilesync.ts](https://github.com/forcedotcom/SalesforceMobileSDK-ReactNative/tree/v14.0.0/src/react.force.mobilesync.ts) in the SalesforceMobileSDK-ReactNative GitHub repo.

#### New in SDK 14.0

| Method                                              | Description                                                                                            |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `resetSyncManager(storeConfig, successCB, errorCB)` | Reset the sync manager by removing all shared instances. Useful for test isolation between test cases. |
