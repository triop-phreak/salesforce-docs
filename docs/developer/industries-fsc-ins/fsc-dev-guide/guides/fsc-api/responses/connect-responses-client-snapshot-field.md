---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e3c875c81b0742c98a22e4b80647a6164912aaee0997fd1182109cb9eb99e09
title: Client Snapshot Field
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-client-snapshot-field.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-client-snapshot-field.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27fa2ee9204003197a259606ead56518a4b29129a63ee9d56678580e6d278323
products:
  - Financial Services
---

# Client Snapshot Field

Output representation of a single resolved field on the household snapshot, including its API name, data type, label, and value.

## JSON Example


```nolang
{
      "fieldApiName": "Name",
      "dataType": "String",
      "label": "Name",
      "value": "Jane Smith",
      "metadata": null
    }
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`dataType`|String|Data type of the field value. This value determines how the field is formatted and displayed. Valid values are String, Email, Phone, URL, Currency, Date, and Badge.|Big, 67.0|67.0|
|`fieldApiName`|String|API name of the field associated with the account. For example, `Name`, `PersonEmail`, `Phone`, and `FinServ__AUM__c`.|Big, 67.0|67.0|
|`label`|String|Display label of the field.|Big, 67.0|67.0|
|`metadata`|Object|JSON object that contains additional parameters for specific field types. For example, for fields of type reference, it includes referenceRecordId and referenceObjectApiName. Shows null if there's no additional metadata.|Big, 67.0|67.0|
|`value`|String|Value of the field. Shows null if the field has no value on the record. Fields that you don't have access to are excluded from the response body.|Big, 67.0|67.0|

