---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d5640f9b6859c47c803dc8449c0b4632decd95c881c865b6afddc97765d93cb
title: Assessment Entities Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_assessment_entities_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_assessment_entities_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec06a741016d46340726c4d9e62debab0d60aa04c42e75998b9a5f94400862fe
products:
  - Consumer Goods
---
# Assessment Entities Output

Output representation of the records matching the supplied filters, one page at a time.

## JSON Example

```
{
  "entityType": "ACCOUNT",
  "records": [
    {
      "recordId": "001xx000003GadmAAC",
      "isAssigned": true,
      "junctionId": "a0Nxx0000000001AAA",
      "computedFields": {
        "Account.Name": "Corner Store #12"
      }
    }
  ],
  "totalSize": 1,
  "nextPageSegment": null,
  "nextPageLastRecordId": null,
  "nextPageOffset": null,
  "responseStatus": "SUCCESS",
  "responseMessage": ""
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`entityType`|String|The object type echoed from the request.|68.0|
|`records`|[Assessment Entity Record](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_assessment_entity_record.md)[]|Matching records for the current page. Page size is controlled by the request "pageSize"; pass the "nextPage\*" fields back in the request "page\*" fields to retrieve subsequent pages. All matching records are returned across pages (no cap).|68.0|
|`nextPageSegment`|String|Opaque pagination token for the next page. Null/absent when there are no more records. Round-trip it back unchanged as the request "pageSegment".|68.0|
|`nextPageLastRecordId`|String|Opaque pagination token for the next page. Null/absent when there are no more records. Round-trip it back unchanged as the request "pageLastRecordId".|68.0|
|`nextPageOffset`|String|Opaque pagination token for the next page. Null/absent when there are no more records. Round-trip it back unchanged as the request "pageOffset".|68.0|
|`responseStatus`|String|Indicates whether the request succeeded or failed. Valid values are SUCCESS and ERROR.|68.0|
|`responseMessage`|String|Provides the response message, including error details when applicable.|68.0|
