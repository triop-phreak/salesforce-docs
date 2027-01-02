---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66b25ce88535777be357250cfeee3cba152ac5a17795219df495e78859a00d6d
title: Context Definition Upgrade (PATCH)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-resources-context-definition-upgrades.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-context-definition-upgrades.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b7347a4dca9597cc2bac13e67a00dc7964013aec0baa354cc25bfb9f24badc5
products:
  - Industry Solutions
---

# Context Definition Upgrade (PATCH)

Upgrade a context definition. Once an extended definition is created from a base standard definition, use this API to reflect any updates made to the base standard definition in the extended definition.

## Resource



```nolang
/connect/context-definitions/upgrades
```

## Example for PATCH



```nolang
https://{yourInstance}.salesforce.com/services/data/v64.0/connect/context-definitions/upgrades
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

64.0

## HTTP Methods

PATCH

## Request Body for PATCH

### JSON Example



```nolang
{
  "contextDefinitions": [
    {
      "contextDefinitionId": "11Oxx0000006PfZEAU",
      "upgradeMode": "Sync"
    }
  ]
}
```

### Properties

| Name                  | Type   | Description                                                                                                                               | Required or Optional | Available Version |
| --------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `contextDefinitionId` | String | ID of this context definition to be upgraded.                                                                                             | Required             | 64.0              |
| `upgradeMode`         | String | The upgrade mode enum. Possible values are:<ul><li>_Sync_</li><li>_Preview_</li><li>_Override_ <br>The default value is _Sync_.</li></ul> | Optional             | 64.0              |

## Response Body for PATCH

[Context Definition Information](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-context-definition-info.md)
