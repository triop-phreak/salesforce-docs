---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27c243f53c76216a560115d4453584321b00397c907f85fb27b2c7dec88061f2
title: Bulk Edit Line Item Attributes Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/business-apis/requests/connect-requests-bulk-edit-line-item-attributes-input.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/connect-requests-bulk-edit-line-item-attributes-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8cb0e91cc5cf49abedefd815ade1361c68d75aec8f044e01b46842863dc2a6c1
products:
  - Media
---

# Bulk Edit Line Item Attributes Input

Specify the record identity metadata used to target each line item record during bulk edit processing.

## JSON Example


```nolang
{
  "id": "a3Dxx0000008AbcEAE",
  "type": "AdQuoteLine"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`id`|String|Unique identifier of the line item record that the bulk edit request updates.|Optional|67.0|
|`type`|String|API object type for the target record, such as `AdQuoteLine` or a related line detail object.|Optional|67.0|

