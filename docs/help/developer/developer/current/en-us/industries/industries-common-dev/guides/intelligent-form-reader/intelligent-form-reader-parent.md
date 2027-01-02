---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2faa9c88266f0593084d6478c7a503bb9c6d8410ea378d545d4983fc6fa0d38d
title: Intelligent Form Reader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/intelligent-form-reader-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-form-reader-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 951a8f5b3d0c34f29cc29f3562e7907027308151d6733618bd39ac1077e0bbd7
products:
  - Industry Solutions
---

# Intelligent Form Reader

Intelligent Form Reader provides optical character recognition to automatically extract data from external documents.

You specify the data’s source form and then map the fields in the form to the equivalent fields in Salesforce. Use the extracted information to create or update record fields or to verify existing data. For example, check a birthdate in Salesforce against the birthdate in a scanned passport.

- **[Intelligent Form Reader Standard Objects](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/form-reader-standard-objects-overview.md)**

  Use standard objects to create, update, and activate intelligent form reader.

- **[Intelligent Form Reader Business APIs](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/form-reader-apis.md)**

  Use the Intelligent Form Reader Business APIs to read the mapping details of the extracted text that is stored in a Salesforce object. Intelligent Form reader uses optical character recognition to automatically extract data from documents. You specify the kind of form you are getting data from, then map fields in the form to the appropriate fields in the Salesfore objects.

- **[Intelligent Form Reader Metadata API Types](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ocr-metadata-api-parent.md)**

  Metadata API enables you to access some types and feature settings that you can customize in the user interface. For more information about Metadata API and to find a complete reference of existing metadata types, see **[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/)**.

- **[Intelligent Form Reader Tooling API Objects](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ocr-tooling-api-parent.md)**

  Tooling API exposes metadata used in developer tooling that you can access through REST or SOAP. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata. For more information about Tooling API objects and to find a complete reference of all the supported objects, see **[Introducing Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm)**.

- **[Intelligent Form Reader Standard Invocable Actions](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/form-reader-standard-actions-parent.md)**

  Intelligent Form Reader detects and extracts text from a document using the Amazon Textract API, which is based on optical character recognition. With the standard invocable actions, you can automate the text extraction process, which includes detecting and extracting the text, fetching the extracted text, and selecting an OCR template for the extracted text
