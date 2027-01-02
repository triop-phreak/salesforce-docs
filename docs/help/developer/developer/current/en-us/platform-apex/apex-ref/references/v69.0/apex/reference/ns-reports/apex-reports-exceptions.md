---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e1ceec4c14b361464d7efe45fd680c5b9048f6001483d952754b7efd5620e35
title: Reports Exceptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/apex-reports-exceptions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-reports-exceptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17bf957bf5a4a827e00b4adf0a8f8d6cfa96a9b83d6bc648fa8bf046954460a8
products:
  - Salesforce Platform
---

# Reports Exceptions

The `Reports` namespace contains exception classes.

All exception classes support built-in methods for returning the error message and exception type. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/exception/apex-classes-exception-methods.md).

The `Reports` namespace contains these exceptions:

|Exception|Description|Methods|
|---------|-----------|-------|
|`Reports.FeatureNotSupportedException`|Invalid report format| |
|`Reports.InstanceAccessException`|Unable to access report instance| |
|`Reports.InvalidFilterException`|Filter validation error|`List<String> getFilterErrors()` returns a list of filter errors|
|`Reports.InvalidReportMetadataException`|Missing metadata for filters|`List<String> getReportMetadataErrors()` returns a list of metadata errors|
|`Reports.InvalidSnapshotDateException`|Invalid historical report format|`List<String> getSnapshotDateErrors()` returns a list of snapshot date errors|
|`Reports.MetadataException`|No selected report columns| |
|`Reports.ReportRunException`|Error running report| |
|`Reports.UnsupportedOperationException`|Missing permissions for running reports| |

