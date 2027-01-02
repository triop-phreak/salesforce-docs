---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f72721a18b0a21e802712239a6620b4cb3745b39f7efc014fe5a00e289e62bb2
title: Flexible Hierarchy Snapshot Display Value Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-flexible-hierarchy-snapshot-display-value.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-flexible-hierarchy-snapshot-display-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90fac6ee86c6ad7346056d0baf38a73f82bc9caad692211b9bfb780bcb46da59
products:
  - Financial Services
---

# Flexible Hierarchy Snapshot Display Value Details

Field value captured on a snapshot node or relationship at the time the snapshot was taken.

## JSON Example


```nolang
{
  "fieldName": "Name",
  "fieldLabel": "Account Name",
  "fieldType": "String",
  "fieldValue": "EMEA Region",
  "isLookup": false,
  "isNameField": true
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`extraTypeInfo`|String|Additional type information for the field, such as picklist details.|Big, 68.0|68.0|
|`fieldLabel`|String|Display label of the field.|Big, 68.0|68.0|
|`fieldName`|String|API name of the field.|Big, 68.0|68.0|
|`fieldType`|String|Data type of the field.|Big, 68.0|68.0|
|`fieldValue`|String|String representation of the field value.|Big, 68.0|68.0|
|`isLookup`|Boolean|Indicates whether this field is a lookup field traversal (true) or not (false).|Big, 68.0|68.0|
|`isNameField`|Boolean|Indicates whether this field is the name field of the record (true) or not (false).|Big, 68.0|68.0|
|`isoCode`|String|ISO currency code for currency fields.|Big, 68.0|68.0|
|`lookupFieldLabel`|String|Display label of the lookup relationship field, such as Owner in `Owner.Name`.|Big, 68.0|68.0|
|`referenceId`|String|ID of the referenced record for lookup fields.|Big, 68.0|68.0|
|`scale`|Integer|Scale for numeric fields.|Big, 68.0|68.0|

