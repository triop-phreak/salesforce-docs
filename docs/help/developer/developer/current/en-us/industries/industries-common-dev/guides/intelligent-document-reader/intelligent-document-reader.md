---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a84591d868e795ef4b0fd31d6528287758990bf1e60bd02e9db76d3ed68b1ef
title: Intelligent Document Reader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/intelligent-document-reader.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: face27b23429e3f804902f148379fade256719092b159eb29d357f43bbea8493
products:
  - Industry Solutions
---

# Intelligent Document Reader

Intelligent Document Reader provides optical character recognition to automatically extract data from external documents.

| Required Editions                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                                                  |
| Available in: [View product and edition availability](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_editions_permissions.htm&type=5) |

You specify the data’s source form and then map the fields in the form to the equivalent fields in Salesforce. Use the extracted information to create or update record fields or to verify existing data. For example, check a birthdate in Salesforce against the birthdate in a scanned passport.

- **[Intelligent Document Reader Standard Objects](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/standard-objects/intelligent-document-reader-objects-overview.md)**

  Use standard objects to create, update, and activate Intelligent Document Reader.

- **[Apex Reference](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-reference/intelligent-doc-reader-apex-reference.md)**

  This Apex reference goes into detail about the built-in Apex classes and interfaces.

- **[Intelligent Document Reader Business APIs](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/business-apis/intelligent-document-reader-apis.md)**

  Use the Intelligent Document Reader Business APIs to read the mapping details of the extracted text that is stored in a Salesforce object. Intelligent Document Reader uses optical character recognition to automatically extract data from documents. You specify the kind of form you’re getting data from, then map fields in the form to the appropriate fields in the Salesforce objects.

- **[OCR Metadata API Types](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/metadata-api/intelligent-document-reader-metadata-api.md)**

  Metadata API enables you to access some types and feature settings that you can customize in the user interface. For more information about Metadata API and to find a complete reference of existing metadata types, see **[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/)**.

- **[OCR Tooling API Objects](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api/intelligent-document-reader-tooling-api.md)**

  Tooling API exposes metadata used in developer tooling that you can access through REST or SOAP. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata. For more information about Tooling API objects and to find a complete reference of all the supported objects, see **[Introducing Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm)**.

- **[Intelligent Document Reader Standard Invocable Actions](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-standard-actions-parent.md)**

  Intelligent Document Reader detects and extracts text from a document using the Amazon Textract API, which is based on optical character recognition. With the standard invocable actions, you can automate the text extraction process, which includes detecting and extracting the text, fetching the extracted text, and selecting an OCR template for the extracted text.
