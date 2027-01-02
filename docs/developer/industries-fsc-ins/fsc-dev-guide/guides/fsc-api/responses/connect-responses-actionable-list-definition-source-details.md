---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7ef891d44426006fe0f56fa089e71d1b1457771b363436392e829d639d11d53
title: Actionable List Definition Source Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-actionable-list-definition-source-details.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-definition-source-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ee2b0eddf717b6f56836db0c017418e3de56802d609dd2233f4845af01ac0ca
products:
  - Financial Services
---

# Actionable List Definition Source Details

The response representation of the source details for the actionable list definition.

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

|Property Name|Type|Description|
|-------------|----|-----------|
|`objectName`|String|Object name of the source type that’s associated with the actionable list definition.|
|`anchorKeyField`|String|API name of the field on the source object that references the record ID of the anchor object associated with the actionable list definition.|
|`sourceColumns`|Actionable List Definition Source Column[]|Source column configurations for the actionable list definition. Empty array if none are configured or if the source type is CRM Analytics. See [Actionable List Definition Source Column](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-definition-source-column.md).|

