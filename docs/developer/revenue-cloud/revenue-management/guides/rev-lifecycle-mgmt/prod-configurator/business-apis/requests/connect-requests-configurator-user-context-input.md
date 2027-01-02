---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e47dbbe09dcc6e936fd0e45a6ebf9178d6733f408879e2906dbba33ba331c8d
title: User Context Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/requests/connect-requests-configurator-user-context-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-user-context-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e92ad1543dfaf016bd8c3008fb09c683cc160568a573c85e80e01e7e7bbf319
products:
  - Revenue Cloud
---

# User Context Input

Input representation of the request to get the context details of a user, which are used for qualification rules.

## JSON Example


```nolang

    "qualificationContext": {
        "accountId": "001DU000001nHUGYA2",
        "contactId": "003xx00000000D7AAI"
    }
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`accountId`|String|ID of the account in a user context.|Optional|60.0|
|`contactId`|String|ID of the contact in a user context.|Optional|60.0|
|`contextId`|String|ID of the context that represents the created session.|Optional|60.0|

