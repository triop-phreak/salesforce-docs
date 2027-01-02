---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d429ac51a9e74408eb75c9b549c976d288626c39f769ed17d07ef7ed8f9bdf18
title: User Context Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-user-context-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-user-context-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3e90601077e54a63f2b7bf242b9e5d0e8e8b26c1888973e8c4e349320c02019
products:
  - Industry Solutions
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

