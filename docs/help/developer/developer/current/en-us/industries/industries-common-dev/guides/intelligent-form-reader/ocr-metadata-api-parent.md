---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9a0aafcbd71da200bfd1643e68d5cc0cc574ba5c76197705af5cbe074c3e651
title: Intelligent Form Reader Metadata API Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/ocr-metadata-api-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ocr-metadata-api-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0917568b09320eb445d4bc808d3b52469c545fbe93d03fe26e24970087d6b20
products:
  - Industry Solutions
---

# Intelligent Form Reader Metadata API Types

Metadata API enables you to access some types and feature settings that you can customize in the user interface. For more information about Metadata API and to find a complete reference of existing metadata types, see **[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/)**.

The following list links to reference information for these metadata types.

- [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm)

  Represents the metadata associated with a flow that encompasses the flow's structure, logic, and run-time behavior.

  - [Flow for Intelligent Form Reader](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/form-reader-flow-metadata-api.md)

    Intelligent Form Reader exposes additional actionType values for the FlowActionCall metadata type.

- [OcrSampleDocument](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_ocrsampledocument.htm)

  Represents the details of a sample document or a document type that's used as a reference while extracting and mapping information from a customer form. This type extends the Metadata metadata type and inherits its fullName field.

- [OcrTemplate](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_ocrtemplate.htm)

  Represents the details of the mapping between a form and a Salesforce object using Intelligent Form Reader. This type extends the Metadata metadata type and inherits its fullName field.
