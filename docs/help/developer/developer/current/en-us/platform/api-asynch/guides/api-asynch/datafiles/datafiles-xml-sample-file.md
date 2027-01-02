---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1c7a5b42a9138399c3c183670bca89e44f0ec9d4605aeb5bd63fd2f8c6554ce
title: Sample XML File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/datafiles/datafiles-xml-sample-file.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-xml-sample-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 532f7170fe14d6a5c617b6acbc44919e6d24f51ac2a5a5e77a6dc4cd6c3a1ec3
products:
  - Salesforce Platform
---

# Sample XML File

This XML sample includes two records for the Account object. Each record contains three fields. You can include any field for an object that you're processing. If you use this file to update existing accounts, any fields that aren't defined in the XML file are ignored during the update. You must include all required fields when you create a record.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<sObjects xmlns="http://www.force.com/2009/06/asyncapi/dataload">
   <sObject>
      <Name>Xytrex Co.</Name>
      <Description>Industrial Cleaning Supply Company</Description>
      <Account Number>ABC15797531</Account Number>
   </sObject>
   <sObject>
      <Name>Watson and Powell, Inc.</Name>
      <Description>Law firm. New York Headquarters</Description>
      <Account Number>ABC24689753</Account Number>
   </sObject>
</sObjects>
```

**See Also**  


-   [Sample CSV File](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-csv-sample-file.md)
-   [Sample JSON File](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-json-sample-file.md)

