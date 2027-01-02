---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3be804cfe4b5e25d139c86f97037abb000312d458a5e8db2094ae3d52be6bd36
title: Prepare Data Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/datafiles/datafiles-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0cdc72cc28ee4f92bfe67617d082dc05e551269656c6ef2afe04cc36dbb4fc9
products:
  - Salesforce Platform
---

# Prepare Data Files

The Bulk API processes records in comma-separated values (CSV) files, XML files, or JSON files.

**note:** For best performance, Salesforce recommends the following order of preference for data files: CSV, JSON, XML.

For information about loading records containing binary attachments, see [Load Binary Attachments](https://developer.salesforce.com/docs/platform/api-asynch/binary/binary-intro.md).

For information about loading data from third-party sources, see [Map Data Fields](https://developer.salesforce.com/docs/platform/api-asynch/asynch-api-mapping.md).

-   **[Find Field Names](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-field-names.md)**  


    After you set up your client, you can build client applications that use the Bulk API. Use the following sample to create a client application. Each section steps through part of the code. The complete sample is included at the end.

-   **[Valid Date Format in Records](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-date-format.md)**  


    Specify the right format for `dateTime` and `date` fields.

-   **[Prepare CSV Files](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-csv-preparing.md)**  


    The first row in a CSV file lists the field names for the object that you're processing. Each subsequent row corresponds to a record in Salesforce. A record consists of a series of fields that are delimited by commas. A CSV file can contain multiple records and constitutes a batch.

-   **[Prepare XML and JSON Files](https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-xml-preparing.md)**  


    The Bulk API processes records in XML, JSON, or CSV files. An XML or JSON file can contain multiple records and constitutes a batch. A record in an XML file is defined in an `sObjects` tag.


