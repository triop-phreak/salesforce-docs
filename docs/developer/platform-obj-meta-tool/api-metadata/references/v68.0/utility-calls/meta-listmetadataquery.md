---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7246820cd12b6e09c02ad3f5b89398479a952aae10be431c9757f4be38386543
title: ListMetadataQuery
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/utility-calls/meta-listmetadataquery.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/utility-calls/meta-listmetadataquery.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cf5e0823fefd2fe1caf7d5c5c060f69769f177d2817e57d77fd9d965e0733fe
products:
  - Salesforce Platform
---

# ListMetadataQuery

The `ListMetadataQuery` parameter represents a list of objects that specify which components you are interested in.

## folder

- **Type**: string
- **Description**: The folder associated with the component. This field is required for components that use folders, such as [Dashboard](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_dashboard.htm), [Document](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_document.htm), [EmailTemplate](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_emailtemplate.htm), or [Report](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_report.htm).

## type

- **Type**: string
- **Description**: Required. The metadata type, such as `CustomObject`, `CustomField`, or `ApexClass`.
