---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3388c841255df19b5e63d154b76baa798641127f8da6f239f39728bfa2c904cb
title: Actionable List Definition Source Column Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-actionable-list-definition-source-column-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-actionable-list-definition-source-column-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54045b32e5104b64d825010aad32bfbcb856b592aa09c5fa0c870d97d53b7fa4
products:
  - Financial Services
---

# Actionable List Definition Source Column Input

A source column configuration used for filtering and picklists on an actionable list definition.

## JSON Example


```nolang
{
  "sourceColumnApiName": "City__c",
  "isTypeAheadSearchEnabled": true
}

```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`sourceColumnApiName`|String|API name of the field on the data model object. This value is the unique key for upsert.|Required|
|`isTypeAheadSearchEnabled`|Boolean|Indicates whether the column renders as a multi-select picklist (`true`) or as a free-text input (`false`). This property is valid only for text columns. The default value is `false`.|Optional|

