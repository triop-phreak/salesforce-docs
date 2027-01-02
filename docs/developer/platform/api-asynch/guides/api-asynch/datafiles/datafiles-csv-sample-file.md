---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c04c4763a9dadedd9f4df259214e62ec14257ed41fe09c0d42df3207835d9c99
title: Sample CSV File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/datafiles/datafiles-csv-sample-file.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-csv-sample-file.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 110a9bd20fa2e43c2f8d65a2ea585976d5d932a1e5dce65c15c8abd908340375
products:
  - Salesforce Platform
---

# Sample CSV File

The CSV sample includes two records for the Contact object. Each record contains six fields. You can include any field for an object that you’re processing. If you use a CSV file to update existing accounts, fields that aren’t defined in the CSV file are ignored during the update. Include all required fields when you create a record.

This sample sets a relationship between the records that you’re processing and existing contact records with the email addresses `buyer@salesforcesample.com` and `cto@salesforcesample.com`. If you try to insert the records in this sample into an org that doesn’t contain contacts with those email addresses, the insertion fails.

To use this sample CSV for testing purposes, either remove `ReportsTo.Email` and its associated values or pre-insert contacts in your org that have these email addresses.

```nolang
FirstName,LastName,Title,ReportsTo.Email,Birthdate,Description
Tom,Jones,Senior Director,buyer@salesforcesample.com,1940-06-07Z,"Self-described as ""the top"" branding guru on the West Coast"
Ian,Dury,Chief Imagineer,cto@salesforcesample.com,,"World-renowned expert in fuzzy logic design. 
Influential in technology purchases."

```

The `Description` field for the last record includes a line break, which is why the field value is enclosed in double quotes.

**See Also**  


-   [Sample XML File](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-xml-sample-file.md)
-   [Sample JSON File](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-json-sample-file.md)

