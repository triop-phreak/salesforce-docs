---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 01f0f6bb3d4cc60be3a2826b8b5c8c453cadff1481c52a64bd9fe07a9f5f2eb4
title: RecordFilterCriteriaFamily Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-recordfiltercriteriafamily-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-recordfiltercriteriafamily-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1157f6a628da576c988bf0a821e3666fce680dd96cd170018c6b4c4f956d6aa
products:
  - Salesforce Platform
---

# RecordFilterCriteriaFamily Class

Filter records on recordset filter criteria.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## RecordFilterCriteriaFamily Methods

These methods are for `RecordFilterCriteriaFamily`. All methods are static.

-   **[evaluateRecordsetFilterCriteria(recordsetFilterCriteriaInput)](#evaluaterecordsetfiltercriteriarecordsetfiltercriteriainput)**  


    Filter records on recordset filter criteria.


### `evaluateRecordsetFilterCriteria(recordsetFilterCriteriaInput)`

Filter records on recordset filter criteria.

#### API Version

53.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RecordsetFilterCriteriaCollection evaluateRecordsetFilterCriteria(ConnectApi.RecordsetFilterCriteriaInput recordsetFilterCriteriaInput)`



#### Parameters

- _recordsetFilterCriteriaInput_

    - : Type: [`ConnectApi.RecordsetFilterCriteriaInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-recordset-filter-criteria.md)

      `ConnectApi.RecordsetFilterCriteriaInput` object providing a set of recordset filter criteria and records.

#### Return Value

Type: [`ConnectApi.RecordsetFilterCriteriaCollection`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-recordset-filter-criteria-collection.md)

#### Usage

Field service must be enabled.

