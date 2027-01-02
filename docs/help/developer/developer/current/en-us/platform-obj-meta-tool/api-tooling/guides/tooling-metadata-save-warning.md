---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f462bbe83481626e7ff1bb9c221d08973c6c51e04af7bc8398c4004eaf72a289
title: Allow Metadata Save Operations to Complete with Returned Warnings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/tooling-metadata-save-warning.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/tooling-metadata-save-warning.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c96163da616aeb0b313b5438b69f6971f4af9ccb1c07f7f3cc07f16715da6bf
products:
  - Salesforce Platform
---

# Allow Metadata Save Operations to Complete with Returned Warnings

When a metadata save operation generates warnings, the default behavior of Tooling API is to fail the operation without returning the warnings. For objects in both the Tooling API and Metadata API WSDLs, you can indicate that you want error-free save operations to complete successfully, returning any warnings.

To indicate that you want error-free save operations to complete successfully, returning any generated warnings, specify the header `ignoreSaveWarnings` in your HTTP request.

There is also a SOAP header in Tooling API for saving metadata even if warnings are returned. See [MetadataWarningsHeader](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-header-metadatawarningsheader.html).
