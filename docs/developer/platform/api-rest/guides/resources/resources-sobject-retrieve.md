---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c2cfa123af11d2865930726d01a00d246e03698d93fdefcfe82b6fcc9e47aa7
title: sObject Rows
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-sobject-retrieve.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-retrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5235a9d81e81ace9b4bb144829ce247244bb195211e09fe2c5e6c61d43e287d7
products:
  - Salesforce Platform
---

# sObject Rows

Accesses records based on a specified object and record ID. Retrieves, updates, or deletes records based on the HTTP method. Use the GET method to retrieve records or specific field values, the DELETE method to delete records, or the PATCH method to update records.

To create new records, use the [sObject Basic Information](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-basic-info.md) or [sObject Rows by External ID](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-upsert.md) resources.

-   **[Get Records Using sObject Rows](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-retrieve-get.md)**  


    Gets a record based on the specified object and record ID. The fields and field values of the record are returned in the response body. This resource can be used with external objects in API version 32.0 and later.

-   **[Update Records Using sObject Rows](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-retrieve-patch.md)**  


    Updates a record based on the specified object and record ID. Field values provided in the request body replace the existing values in the record. This resource can be used with external objects in API version 32.0 and later.

-   **[Delete Records Using sObject Rows](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-retrieve-delete.md)**  


    Deletes records based on the specified object and record ID. This resource can be used with external objects in API version 32.0 and later.


