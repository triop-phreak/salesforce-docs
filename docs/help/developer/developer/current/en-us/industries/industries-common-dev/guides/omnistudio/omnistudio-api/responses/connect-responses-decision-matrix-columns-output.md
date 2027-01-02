---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89473b4479ac15c359635407e10206508f8d2bed29fab143a37bf1a98a376d12
title: Decision Matrix Columns Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/omnistudio-api/responses/connect-responses-decision-matrix-columns-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-matrix-columns-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a95779848e1acb8c0057326bbb3e8c2892101c4e10d3eac45ff8176a5572135d
products:
  - Industry Solutions
---

# Decision Matrix Columns Output

Output representation of columns of a decision matrix.

## JSON Example



```nolang
{
   "columns" : [ {
      "apiName" : “Age”,
      "columnType" : "Input",
      "dataType" : "Number",
      "displaySequence" : 1,
      "id" : "0lJR0000000014aMAA",
      "name" : “Age”,
      "rangeValues" : null
   }, {
      "apiName" : “Gender”,
      "columnType" : "Input",
      "dataType" : "Text",
      "displaySequence" : 2,
      "id" : "0lJR0000000014bMAA",
      "name" : “Gender”,
      "rangeValues" : null
   }, {
      "apiName" : “Premium”,
      "columnType" : "Output",
      "dataType" : "Number",
      "displaySequence" : 3,
      "id" : "0lJR0000000014fMAA",
      "name" : "Premium",
      "rangeValues" : null
   } ]
}
```

## Properties

| Property Name | Type                                                                                  | Description                               | Filter Group and Version | Available Version |
| ------------- | ------------------------------------------------------------------------------------- | ----------------------------------------- | ------------------------ | ----------------- |
| `columns`     | [Decision Matrix Column Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-matrix-column-output.md)[] | The list of columns in a decision matrix. | Small, 53.0              | 53.0              |
