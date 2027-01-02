---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fd5d000572e7a5943686fa2d8bab505d81887708bbfbbeed4465f63ee9412fc
title: EVGClientConfigurationBlock Block Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/references/personalization-ios-sdk/v1.5.1/api-reference/EVGClientConfigurationBlock.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGClientConfigurationBlock.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5d542cdd39ea429f5e69256a3caa5edd7c3f36f4efdc9749194c1670a5ce8d7
products:
  - Salesforce Personalization
---
# EVGClientConfigurationBlock Block Reference

| Declared in                       | Availability | References                                                                                                                                                      |
| --------------------------------- | ------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `EVGClientConfigurationBuilder.h` | 1.3.0        | [`[Evergage startWithClientConfiguration:]`](Evergage.md#startwithclientconfiguration:) and [`EVGClientConfigurationBuilder`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGClientConfigurationBuilder.md) |

## Overview

The block/closure used to populate the [`EVGClientConfigurationBuilder`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGClientConfigurationBuilder.md), in order to specify the Marketing Cloud Personalization iOS SDK configuration in [`[Evergage startWithClientConfiguration:]`](Evergage.md#startwithclientconfiguration:).

```c
typedef void (^EVGClientConfigurationBlock) (EVGClientConfigurationBuilder *_Nonnull, builder )
```

## See Also

- [`[Evergage startWithClientConfiguration:]`](Evergage.md#startwithclientconfiguration:)
- [`EVGClientConfigurationBuilder`](https://developer.salesforce.com/docs/marketing/personalization/references/personalization-ios-sdk/EVGClientConfigurationBuilder.md)
