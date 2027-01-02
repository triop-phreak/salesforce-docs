---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68875dd8643575a2d631ba48bc7c8a9f3a2d8f3887806f6ad39e0af86cae6565
title: checkUserIsDeviceOwner(options)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/biometricsservice/reference-lightning-biometricsservice-checkuserisdeviceowner.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-biometricsservice-checkuserisdeviceowner.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b0e78959b8ecba7a0dda6b66b7e105f73fb53bf3d46290cb9df2b4ca5eb9732
products:
  - Salesforce Platform
---
# `checkUserIsDeviceOwner(options)`

Verify if the user is the device owner using the device’s biometrics hardware or pin code.

## Syntax

```javascript
import { getBiometricsService } from 'lightning/mobileCapabilities';
checkUserIsDeviceOwner(options: BiometricsServiceOptions): Promise<Object>;
```

## Parameters

- `options`—(Required) A [`BiometricsServiceOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-biometricsservice-data-types.md) object to configure the BiometricsService request.

## Returns

A Promise object that resolves as a Boolean value. `true` if the user is the registered device owner and `false` otherwise. If an error is encountered, the error is returned via a rejected promise.

## Usage

```javascript
myBiometricsService
  .checkUserIsDeviceOwner(options)
  .then((results) => {
    if (result === true) {
      console.log("✔ Current user is device owner.");
    } else {
      console.log("𐄂 Current user is NOT device owner.");
    }
  })
  .catch((error) => {
    console.error("Error code: " + error.code);
    +console.error("Error message: " + error.message);
  });
```

**See Also**

- [BiometricsService Example](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_biometricsservice_example.htm)
- [BiometricsService Data Types](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-biometricsservice-data-types.md)
