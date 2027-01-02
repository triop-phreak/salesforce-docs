---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 375bfcabca0c9879908381b99d8def093422148573f17638683381667966f38f
title: User Reference Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/responses/connect-responses-user-ref-output.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-responses-user-ref-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8383629c165f32088a6d9dc0d12bd266dac632abdeaa59ba209ff54c0fe52bc0
products:
  - Industry Solutions
---

# User Reference Output

Identify a user reference by user ID and display name in product relationship rule responses.

## JSON Example


```nolang
{
  "id": "005xx0000012AbcAAE",
  "name": "Alex Doe"
}
```

## Properties

|Property Name|Type|Description|Required or Optional|Available Version|
|-------------|----|-----------|--------------------|-----------------|
|`id`|String|User record ID.|Optional|68.0|
|`name`|String|Display name of the user.|Optional|68.0|

