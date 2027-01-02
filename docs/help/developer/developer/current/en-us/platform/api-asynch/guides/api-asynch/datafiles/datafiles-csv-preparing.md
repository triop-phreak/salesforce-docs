---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c172b00209f5762936a59c0e137e61c8b253dcc9629e68ada99b34d284cae0d
title: Prepare CSV Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/datafiles/datafiles-csv-preparing.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-csv-preparing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0bf7cb37df724541a8ca8f4f7b5dd22507105f1250db6ebd7a3a7d4592a05c7
products:
  - Salesforce Platform
---

# Prepare CSV Files

The first row in a CSV file lists the field names for the object that you're processing. Each subsequent row corresponds to a record in Salesforce. A record consists of a series of fields that are delimited by commas. A CSV file can contain multiple records and constitutes a batch.

All the records in a CSV file must be for the same object. You specify this object in the job associated with the batch. All batches associated with a job must contain records for the same object.

Note the following when processing CSV files with the Bulk API:

-   The Bulk API doesn't support any delimiter except for a comma.
-   The Bulk API is optimized for processing large sets of data and has a strict format for CSV files. See [Valid CSV Record Rows](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-csv-valid-record-rows.md). The easiest way to process CSV files is to enable Bulk API for Data Loader.
-   You must include all required fields when you create a record. You can optionally include any other field for the object.
-   If you're updating a record, any fields that aren't defined in the CSV file are ignored during the update.
-   Files must be in UTF-8 format.

**tip:** To import data from CSV files that don’t meet these rules, map the data fields in the CSV file to Salesforce data fields. See [Map Data Fields](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-mapping.md).

-   **[Relationship Fields in a Header Row](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-csv-rel-field-header-row.md)**  


    Many objects in Salesforce are related to other objects. For example, Account is a parent of Contact. You can add a reference to a related object in a CSV file by representing the relationship in a column header. When you're processing records in the Bulk API, you use `RelationshipName.IndexedFieldName` syntax in a CSV column header to describe the relationship between an object and its parent, where RelationshipName is the relationship name of the field and IndexedFieldName is the indexed field name that uniquely identifies the parent record. Use the `describeSObjects()` call in the API to get the `relationshipName` property value for a field.

-   **[Valid CSV Record Rows](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-csv-valid-record-rows.md)**  


    The Bulk API uses a strict format for field values to optimize processing for large sets of data.

-   **[Sample CSV File](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-csv-sample-file.md)**  


    The CSV sample includes two records for the Contact object. Each record contains six fields. You can include any field for an object that you’re processing. If you use a CSV file to update existing accounts, fields that aren’t defined in the CSV file are ignored during the update. Include all required fields when you create a record.


