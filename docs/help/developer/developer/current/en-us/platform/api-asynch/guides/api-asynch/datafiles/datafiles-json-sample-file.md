---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe9dc4f7df6f0c65aea55b2a6659670583b214352c12ee14bde6888ad0d05907
title: Sample JSON File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/datafiles/datafiles-json-sample-file.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-json-sample-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec952e21bf8a03de29b3110fd01f18a1c78b57e0fb6d2b0145eb96dc666c7a86
products:
  - Salesforce Platform
---

# Sample JSON File

This JSON sample includes two records for the Account object. Each record contains three fields. You can include any field for an object that you’re processing. If you use this file to update existing accounts, fields not defined in the JSON file are ignored during the update. You must include all required fields when you create a record.

This JSON sample includes two records for the Account object. Each record contains three fields. You can include any field for an object that you’re processing. If you use this file to update existing accounts, fields not defined in the JSON file are ignored during the update. You must include all required fields when you create a record.

```nolang
[
   {
      "Name" : "Xytrex Co.",
      "Description" : "Industrial Cleaning Supply Company",
      "Account Number" : "ABC15797531"
   },
   {
      "Name" : "Watson and Powell, Inc.",
      "Description" : "Law firm. New York Headquarters",
      "Account Number" : "ABC24689753"     
   }
]
```

**See Also**  


-   [Sample CSV File](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-csv-sample-file.md)
-   [Sample XML File](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-xml-sample-file.md)

