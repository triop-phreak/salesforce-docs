---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09612702bf1dbf524c0ca5cffc341cbd09441a72bc73c9acab8bc54a5de7c2ae
title: Integration Procedure Cache Keys
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/requests/connect-requests-integration-procedure-cache-keys-list.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-integration-procedure-cache-keys-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7ed72741a0b80babd4606d543025b003b0e60ab2512815cde94b5915e722548
products:
  - Industry Solutions
---

# Integration Procedure Cache Keys

Input representation of the cache keys to clear the execution cache.

## JSON Example



```nolang
{
    "cacheKeys": [
      "IP06535636"
    ]
}
```

## Properties

| Name        | Type     | Description                                | Required or Optional | Available Version |
| ----------- | -------- | ------------------------------------------ | -------------------- | ----------------- |
| `cacheKeys` | String[] | List of cache keys to clear the cache for. | Optional             | 64.0              |
