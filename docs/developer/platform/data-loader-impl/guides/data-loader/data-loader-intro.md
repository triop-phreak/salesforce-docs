---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7f437c2d275c663858fd8c7ddd9effe588cce00a6b51f06bbcc2099c0b3b086
title: Data Loader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/data-loader-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/data-loader-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19d8375f843b7fede249c4efd8038aaceff6bce004152e8d71c32d478338554a
products:
  - Salesforce Platform
---

# Data Loader

Data Loader is a client application for the bulk import or export of data. Use it to insert, update, delete, or export Salesforce records. When importing data, Data Loader reads, extracts, and loads data from comma-separated values (CSV) files or from a database connection. When exporting, Data Loader outputs CSV files.

**important:** [Download](https://developer.salesforce.com/tools/data-loader) the latest version of Data Loader. Salesforce doesn't support older versions.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic ([not available in all orgs](https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&type=5)) and Lightning Experience|
|Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** editions|

Data Loader can be used on either MacOS or Windows, and offers these key features.

-   An easy-to-use wizard interface for interactive use
-   An alternative command-line interface for automated batch operations (Windows only)
-   Support for large files with up to 150 million records when used with Bulk API 2.0
-   Drag-and-drop field mapping
-   Support for all objects, including custom objects
-   Process data in both Salesforce and Database.com
-   Detailed success and error log files in CSV format
-   A built-in CSV file viewer

You can use Data Loader in two different ways:

-   User interface—Specify configuration parameters and CSV files used for import and export, and define field mappings that map field names in your import file to field names in Salesforce.
-   Command line (Windows only)—Specify the configuration, data sources, mappings, and actions in files. The command line enables you to set up Data Loader for automated processing.

