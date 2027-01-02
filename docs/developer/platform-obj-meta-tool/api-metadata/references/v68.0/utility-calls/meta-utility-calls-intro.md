---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6730401cc073101e47f4d0df4a71309741d3846cd1617b9d243bc7563136cd38
title: Utility Calls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/utility-calls/meta-utility-calls-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-utility-calls-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a013228f8e33bd14e055c901418c85de5f1d85edd273ce99c9bc65c0b89accc
products:
  - Salesforce Platform
---

# Utility Calls

Use utility calls to gather information that is useful for working with the file-based or CRUD-based calls.

- **[checkStatus()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-checkstatus.md)** - Deprecated. Checks the status of asynchronous metadata calls `create()`, `update()`, or `delete()`, or the declarative metadata call `retrieve()`. This call is removed as of API version 31.0 and is available only in earlier versions.

- **[describeMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-describe.md)** - This call retrieves the metadata that describes your organization. This information includes Apex classes and triggers, custom objects, custom fields on standard objects, tab sets that define an app, and many other metadata types.

- **[describeValueType()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-describevaluetype.md)** - Retrieves the metadata describing a given metadata type (value type).

- **[listMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-listmetadata.md)** - This call retrieves property information about metadata components in your organization. Data is returned for the components that match the criteria specified in the queries parameter. The queries array can contain up to three `ListMetadataQuery` queries for each call. This call supports every metadata type: both top-level, such as CustomObject and ApexClass, and child types, such as CustomField and RecordType.
