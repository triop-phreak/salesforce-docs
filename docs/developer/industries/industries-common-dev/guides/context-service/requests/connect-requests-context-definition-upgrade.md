---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd6a1cbe239b9820f2febb63e56d2c4f98cefb1f8e0e98c691260e8867223118
title: Context Definition Upgrade Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/requests/connect-requests-context-definition-upgrade.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-context-definition-upgrade.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b524e8331e02d5ba6a87e8400b8add07ddaf3503242a5e33b5ddcb23fbce61c9
products:
  - Industry Solutions
---

# Context Definition Upgrade Input

Input representation of context definition upgrade.

## JSON Example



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

## Properties

| Name                  | Type   | Description                                                                                                                               | Required or Optional | Available Version |
| --------------------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `contextDefinitionId` | String | ID of this context definition to be upgraded.                                                                                             | Required             | 64.0              |
| `upgradeMode`         | String | The upgrade mode enum. Possible values are:<ul><li>_Sync_</li><li>_Preview_</li><li>_Override_ <br>The default value is _Sync_.</li></ul> | Optional             | 64.0              |
