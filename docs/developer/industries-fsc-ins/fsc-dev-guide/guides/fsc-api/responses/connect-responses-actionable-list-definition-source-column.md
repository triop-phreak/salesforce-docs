---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae8f3c4faea612de075b1cb22222a83f030b21756f36667be8d557466fe482ff
title: Actionable List Definition Source Column
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-actionable-list-definition-source-column.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-definition-source-column.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0d1158880e19f607989b47cacdcd44df88af0e9915a1901de6999dedb37119c
products:
  - Financial Services
---

# Actionable List Definition Source Column

The response representation of a source column configuration for an actionable list definition.

## JSON Example


```nolang
{
  "sourceColumnApiName": "City__c",
  "isTypeAheadSearchEnabled": true
}

```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`sourceColumnApiName`|String|API name of the field on the data model object source object.|
|`isTypeAheadSearchEnabled`|Boolean|Indicates whether the column renders as a multi-select picklist (`true`) or as a free-text input (`false`).|

