---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86f1abf1ea9e00092aa5f1eef7cfdcd0a12f990259205353889f759a282269f6
title: Context Service Runtime
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/business-apis/runtime-context-intance-management.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/runtime-context-intance-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1da95e9172d5bc0710cdb4d18e9278637b4b1a8efc8610f82409054c87919bbd
products:
  - Industry Solutions
---

# Context Service Runtime

Create new runtime context instances, query data from context instances, and delete context instances.

- **[Context Service (POST)](https://developer.salesforce.com/docs/industries/industries-common-dev/connect-resources-create-context.md)**

  Create new context records by submitting metadata and associated JSON data. After validating the data, the system generates a new context ID. Context objects created using this API apply only to a single request. They cannot be used to pass data across multiple requests.

- **[Context Service (DELETE, GET)](https://developer.salesforce.com/docs/industries/industries-common-dev/connect-resources-context-service-runtime.md)**

  Retrieve the context details using a context ID. Delete a context record using a context ID.

- **[Context Attribute (PATCH)](https://developer.salesforce.com/docs/industries/industries-common-dev/connect-resources-update-context-attribute.md)**

  Update attributes of a context record.

- **[Context Runtime Schema (DELETE)](https://developer.salesforce.com/docs/industries/industries-common-dev/resources/connect-resources-context-runtime-schema.md)**

  Clear runtime schema cache for context definitions and their associated mappings.

- **[Query Context Definition Interfaces (GET)](https://developer.salesforce.com/docs/industries/industries-common-dev/resources/connect-resources-query-context-interfaces.md)**

  Get the lists of metadata associated with context definition interfaces.

- **[Query Context Definition Interface By Name (GET)](https://developer.salesforce.com/docs/industries/industries-common-dev/resources/connect-resources-query-context-interface-by-name.md)**

  Get the details of a context definition interface by using the context definition interface name.

- **[Query Context Records and Children (POST)](https://developer.salesforce.com/docs/industries/industries-common-dev/connect-resources-query-context-records.md)**

  Query context records and their child records by data path.

- **[Query Record Status (PATCH, POST)](https://developer.salesforce.com/docs/industries/industries-common-dev/connect-resources-create-update-query-data-record-status.md)**

  Update the processing status and related error messages of query data records. Create the processing status and related error messages of query data records

- **[Query Tags (POST)](https://developer.salesforce.com/docs/industries/industries-common-dev/connect-resources-create-query-tag.md)**

  Create query tags within a defined context

- **[Write Through Tags (PATCH)](https://developer.salesforce.com/docs/industries/industries-common-dev/connect-resources-write-through-tags.md)**

  Update Context Attributes through tags.
