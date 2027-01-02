---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33f839098f76c99c855d40f0da6c75683f0c344253cd800b6905db0ba090762f
title: getLocationService()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/locationservice/reference-lightning-locationservice-factory.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-factory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a87144bf915bedec92c04f5af29b0224632c723769ad7d0b31ac9f912b9e0cef
products:
  - Salesforce Platform
---
# `getLocationService()`

Use this factory function to get an instance of `LocationService`.

## Syntax

```javascript
import { getLocationService } from 'lightning/mobileCapabilities';
getLocationService(): LocationService
```

## Parameters

None

## Returns

An instance of `LocationService`.

## Usage

Use the instance to make location requests. There are no parameters or options when creating an instance.

**See Also**

- [LocationService Example](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_locationservice_example.htm)
