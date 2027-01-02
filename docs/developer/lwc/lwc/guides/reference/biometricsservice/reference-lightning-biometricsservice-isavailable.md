---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a7edbb732ddeb21f077995cc5ad0efe5bf988729d675abee9615860f6e6080d
title: isAvailable()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/biometricsservice/reference-lightning-biometricsservice-isavailable.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-biometricsservice-isavailable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 761e29bfa7b7b3ce0881912573a78557f8aa29aba326eacce15825fcaf3edf1d
products:
  - Salesforce Platform
---
# `isAvailable()`

Use this function to determine whether BiometricsService functionality is available.

## Syntax

```javascript
import { getBiometricsService } from 'lightning/mobileCapabilities';
isAvailable(): Boolean
```

## Parameters

None.

## Returns

Returns `true` when used on a [supported device](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_biometricsservice_compatibility.htm) and `false` otherwise.

## Usage

```javascript
handleVerifyClick(event) {
    const myBiometricsService = getBiometricsService();
    if(myBiometricsService.isAvailable()) {
        // Perform biometrics service operations
    }
    else {
        // BiometricsService not available or consuming app hasn’t implemented it.
        // Handle with message, error, beep, and so on
    }
}

```

**See Also**

- [BiometricsService Example](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_biometricsservice_example.htm)
