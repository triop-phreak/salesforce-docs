---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d61dd7f72829588e19ae8e29846db342fe4e4228929673ca4961392de996f30b
title: OCR Metadata API Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/metadata-api/intelligent-document-reader-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c57bbc165ed2ec4933ab354a0d956910ba0d8dc8cc48cf2451bcef04d173a1f7
products:
  - Industry Solutions
---

# OCR Metadata API Types

Metadata API enables you to access some types and feature settings that you can customize in the user interface. For more information about Metadata API and to find a complete reference of existing metadata types, see **[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/)**.

- **[Flow for Intelligent Document Reader](https://developer.salesforce.com/docs/industries/industries-common-dev/intelligent-document-reader-flow-metadata-api.md)**

  Represents the metadata associated with a flow. With a flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

- **[OcrSampleDocument](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-meta-ocrsampledocument.md)**

  Represents the details of a sample document or a document type that's used as a reference while extracting and mapping information from a customer form.This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

- **[OcrTemplate](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-meta-ocrtemplate.md)**

  Represents the details of the mapping between a form and a Salesforce object using Intelligent Document Reader.This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

- **[Settings](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/einstein-settings-metadata-api-parent.md)**

  Represents the organization settings to control the settings related to Intelligent Document Reader. For more information, see **[Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm)**.
