---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b6905c34d1dfe6460db90ebcb626bd44ec12bf221e05c135e226246fc76e9d8
title: User Context Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/requests/connect-requests-user-context-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-user-context-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3e90601077e54a63f2b7bf242b9e5d0e8e8b26c1888973e8c4e349320c02019
products:
  - Revenue Cloud
---

# User Context Input

Input representation of the details with the user context.

## JSON Example


```nolang

    "userContext": {
        "accountId": "001xx0000000001AAA",
        "contactId": "003xx00000000D7AAI",
        "contextId": "e055bb18-d4e8-41c3-881e-0132b9561708"
    }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`account​Id`|String|ID of the account in a user context.|Optional|60.0|
|`contact​Id`|String|ID of the contact in a user context.|Optional|60.0|
|`context​Id`|String|ID of the context that represents the created session.|Optional|60.0|

