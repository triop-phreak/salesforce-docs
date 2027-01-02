---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 579423b50edcef8efd64e4e59535c20020b78ccdd7694526ed0e309d7da915e7
title: Object CSV Data Template
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/responses/connect-responses-object-csv-data-template.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-responses-object-csv-data-template.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40a15242d61cc045cfe7d5bb1bb0310639617028c72ee18f22bccc3a161a0ccc
products:
  - Net Zero
---

# Object CSV Data Template

Output representation of the CSV data template for an object.

## JSON Example


```nolang
{
template: {
‘objectName’: ”“, 
‘editableFields’: [
{
   “apiName” : “”,
   “fieldName” : “”,
   “fieldType” : “”,
   “required” : “”
}
],
‘readOnlyFields’: [
{
   “apiName” : “”,
   “fieldName” : “”,
   “fieldType” : “”
   “required” : “”
}
]
    },
code (Integer): 0
message (String) : “”
}

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|Integer|The request response code.|Small, 58.0|58.0|
|`message`|String|The request response message.|Small, 58.0|58.0|
|`template`|[CSV Data Template](https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-responses-csv-data-template.md)[]|The details of the CSV data template.|Small, 58.0|58.0|

