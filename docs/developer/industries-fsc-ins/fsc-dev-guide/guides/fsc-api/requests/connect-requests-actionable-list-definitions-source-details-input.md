---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8aa6c5af968b1e41abccd9ad95614fb64e33afc86689290204811acea4351b8
title: Actionable List Definitions Source Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-actionable-list-definitions-source-details-input.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-actionable-list-definitions-source-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdebe5a6d65f52f10b2656623a1b12b423271f2eefaaee9550a00e3657e1e7fc
products:
  - Financial Services
---

# Actionable List Definitions Source Details Input

Source configuration details for an actionable list definition.

## JSON Example


```nolang
{
  "objectName": "AccountDMO",
  "anchorKeyField": "accountId",
  "sourceColumns": [
    {
      "sourceColumnApiName": "City__c",
      "isTypeAheadSearchEnabled": true
    }
  ]
}

```

## Properties

|Property Name|Type|Description|Required|
|-------------|----|-----------|--------|
|`objectName`|String|Name of the Data Model Object (DMO) that’s associated with the actionable list definition.|Optional|
|`anchorKeyField`|String|API name of the field on the source object that references the record ID of the anchor object associated with the actionable list definition.|Optional|
|`sourceColumns`|Actionable List Definition Source Column Input[]|Optional source column configurations for filtering and picklists. Source columns are supported only for Data Cloud data model object definitions. Omit this property to skip source-column creation. See [Actionable List Definition Source Column Input](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-actionable-list-definition-source-column-input.md).|Optional|

