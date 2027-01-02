---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3ab977ac97a8ff418736a1038af6b46622f6dc8c95384ff8323fe0ece469b30
title: isBiometricsReady(options)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/biometricsservice/reference-lightning-biometricsservice-isbiometricsready.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-biometricsservice-isbiometricsready.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80320983929039709816ab817c79d410bfb339b4e9c1592ceb48ddb49d2b4553
products:
  - Salesforce Platform
---
# `isBiometricsReady(options)`

Verify if the biometrics hardware or pin code is available to use to verify the user’s device ownership.

## Syntax

```javascript
import { getBiometricsService } from 'lightning/mobileCapabilities';
isBiometricsReady(options: BiometricsServiceOptions): Promise<Object>;
```

## Parameters

- `options`—(Required) A [`BiometricsServiceOptions`](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-biometricsservice-data-types.md) object to configure the BiometricsService request.

## Returns

A Promise object that resolves as a Boolean value. `true` if the biometrics hardware or pin code is available for use and `false` otherwise. If an error is encountered, the error is returned via a rejected promise.

## Usage

```javascript
myBiometricsService
  .isBiometricsReady(options)
  .then((results) => {
    if (result === true) {
      console.log("✔ Biometrics ready.");
    } else {
      console.log("𐄂 Biometrics unavailable.");
    }
  })
  .catch((error) => {
    console.error("Error code: " + error.code);
    +console.error("Error message: " + error.message);
  });
```

**See Also**

- [BiometricsService Example](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_biometricsservice_example.htm)
