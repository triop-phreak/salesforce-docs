---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 529b380010e4d25293d50296a4189dd6d286e9f6f04cc7755be94d0314f6f9c2
title: CRUD-Based Calls
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/crud-based-calls/meta-crud-based-calls-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-crud-based-calls-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ded32603626dd81f400e8127f077681b82e8c4c74c989c2126da8723e8171335
products:
  - Salesforce Platform
---

# CRUD-Based Calls

Use CRUD-based calls to work with metadata components in a manner similar to how synchronous API calls in the enterprise WSDL act upon objects.

- **[createMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-createmetadata.md)** - Adds one or more new metadata components to your organization synchronously.

- **[readMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-readmetadata.md)** - Returns one or more metadata components from your organization synchronously.

- **[updateMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-updatemetadata.md)** - Updates one or more metadata components in your organization synchronously.

- **[upsertMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-upsertmetadata.md)** - Creates or updates one or more metadata components in your organization synchronously.

- **[deleteMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-deletemetadata.md)** - Deletes one or more metadata components from your organization synchronously.

- **[renameMetadata()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-renamemetadata.md)** - Renames a metadata component in your organization synchronously.

- **[create()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-create.md)** - Deprecated. Adds one or more new metadata components to your organization asynchronously. This call is removed as of API version 31.0 and is available in earlier versions only. Use `createMetadata()` instead.

- **[delete()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-delete.md)** - Deprecated. Deletes one or more components from your organization asynchronously. This call is removed as of API version 31.0 and is available in earlier versions only. Use `deleteMetadata()` instead.

- **[update()](https://developer.salesforce.com/docs/platform/api-metadata/references/crud-based-calls/meta-update.md)** - Deprecated. Updates one or more components in your organization asynchronously. This call is removed as of API version 31.0 and is available in earlier versions only. Use `updateMetadata()` or `renameMetadata()` instead.
