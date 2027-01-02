---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b99e5cf8d7d3478c9059b683307a01418ad4f87e68f512d305fb03b5c53f95a9
title: Actionable List Definitions Data Column
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-actionable-list-definitions-data-column.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-actionable-list-definitions-data-column.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5eb9ea0fe3a35042df8aa074ab76eee8396dead6b83b13d42209d5fd0a99fc17
products:
  - Financial Services
---

# Actionable List Definitions Data Column

Metadata for a single column in the actionable list definition records response.

## JSON Example


```nolang
{
  "dataType": "Text",
  "sourceColumnName": "Name",
  "columnApiName": "Account.Name"
}

```

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`columnApiName`|String|API name of the column in the source object.|
|`dataType`|String|Data type of the column in the actionable list.|
|`sourceColumnName`|String|Name of the field of the source object that’s displayed as the column name for the actionable list.|

