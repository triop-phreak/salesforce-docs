---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7dfba04f915e26a3603233d9cccce1791057763af2852e955c55598b79078358
title: Prepare XML and JSON Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/datafiles/datafiles-xml-preparing.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-xml-preparing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81e655ffd1af7a572e541e40319f39a14b69b46aa3bf2013d2b6b6326c1b4433
products:
  - Salesforce Platform
---

# Prepare XML and JSON Files

The Bulk API processes records in XML, JSON, or CSV files. An XML or JSON file can contain multiple records and constitutes a batch. A record in an XML file is defined in an `sObjects` tag.

All records in an XML or JSON file must be for the same object. You specify the object in the job associated with the batch. All batches associated with a job must contain records for the same object.

When processing XML or JSON files with the Bulk API:

-   You must include all required fields when you create a record. You can optionally include any other field for the object.
-   If you’re updating a record, fields not defined in the file are ignored during the update.
-   Files must be in UTF-8 format.

-   **[Relationship Fields in Records](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-xml-rel-fields.md)**  


    Some objects also have relationships to themselves. For example, the `ReportsTo` field for a contact is a reference to another contact.

-   **[Valid XML and JSON Records](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-xml-valid-records.md)**  


    A batch request in an XML or JSON file contains records for one object type. Each batch in an XML file uses this format, with each `sObject` tag representing a record.

-   **[Sample XML File](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-xml-sample-file.md)**  


    This XML sample includes two records for the Account object. Each record contains three fields. You can include any field for an object that you're processing. If you use this file to update existing accounts, any fields that aren't defined in the XML file are ignored during the update. You must include all required fields when you create a record.

-   **[Sample JSON File](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-json-sample-file.md)**  


    This JSON sample includes two records for the Account object. Each record contains three fields. You can include any field for an object that you’re processing. If you use this file to update existing accounts, fields not defined in the JSON file are ignored during the update. You must include all required fields when you create a record.


