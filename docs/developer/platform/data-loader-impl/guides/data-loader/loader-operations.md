---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d34add552c678f7e0840a60f42e9a817f2bf442c3734ea642984ff191fb40b6a
title: Data Loader Command-Line Operations and Exit Codes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/loader-operations.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader-operations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5a39ec79be54ed94ebf76f7ef9c0656a11faced6f717d33e5e227ed41303012
products:
  - Salesforce Platform
---

# Data Loader Command-Line Operations and Exit Codes

When running Data Loader in batch mode from the command line, several operations are supported. An operation represents the flow of data between Salesforce and an external data source, such as a CSV file or database. You can use these operations and refer to these exit codes.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic ([not available in all orgs](https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&type=5)) and Lightning Experience|
|Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** editions|

## Operations

**note:** The Data Loader command-line interface is supported for Windows only.

**note:** Enter values in the `process.operation` parameter in lowercase.

|Operation|Description|
|---------|-----------|
|extract|Uses the [Salesforce Object Query Language](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql.htm) to export a set of records from Salesforce. The exported data is written to a data source. Soft-deleted records are not included.|
|extract_all|Uses SOQL to export a set of records from Salesforce, including existing and soft-deleted records. The exported data is written to a data source.|
|insert|Loads data from a data source into Salesforce as new records.|
|update|Loads data from a data source into Salesforce, and updates existing records with matching ID fields.|
|upsert|Loads data from a data source into Salesforce. Existing records with a matching custom external ID field are updated. Records without matches are inserted as new records.|
|delete|Loads data from a data source into Salesforce, and deletes existing records with matching ID fields. Deleted records are moved to the Recycle Bin.|
|hard_delete|Loads data from a data source into Salesforce, and deletes existing records with matching ID fields without first storing them in the Recycle Bin.|

## Exit Codes

To help you find the cause of an error, Data Loader version 62 and later uses these exit codes.

|Exit Code|Description|
|---------|-----------|
|0|Successful execution. If the property `process.batchMode.exitWithErrorOnFailedRows` is set to `false` (default is `false`) in the Data Loader config.properties file, then the execution can succeed, even if one or more rows fails to upload.|
|1|Client-side error occurred.|
|2|Server-side error occurred.|
|3|Error in executing the operation.|
|4|Operation succeeded but failed to upload one or more rows due to an error in data. This exit code is only used if the property `process.batchMode.exitWithErrorOnFailedRows` is set to `true` (default is `false`) in the Data Loader config.properties file.|

