---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e63274249afc4e938f6a473757457416f48a237e3725ab75acbd55f19fe2908b
title: Document Processing
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-aws-document-processing.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-document-processing
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b56bb7052d114cfd467c3667bebacccd8b9657c4dac9da68902a4a32bd8e3ec1
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Document Processing

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The document processing action steps enable you to extract data from documents and translate text by
using the Amazon Translate and Amazon Textract services.

Action steps that use Amazon Textract services process the document in a synchronous fashion,
therefore Amazon does not store the document. These action steps automatically convert PDF files to
PNG images. You can adjust the fidelity of the conversion in the properties grid of the action step.

To use these action steps, you need an active subscription to AWS.

- [Credentials For AWS](https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-operations-credentials-for-aws)

  The Credentials for AWS action step enables you to set up your AWS credentials one time and then
  reference them in any other AWS action step that requires them.

- [Entitites With AWS](https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-operations-entities-with-aws)

  The Entities with AWS action step enables you to use Amazon Comprehend to inspect text for named
  entities and return information about them.

- [ERP Docs With AWS](https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-operations-erp-docs-with-aws)

  The ERP Docs with AWS enables you to use Amazon Textract to analyze invoices and receipts to
  extract relevant data.

- [Key Values With AWS](https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-operations-key-values-with-aws)

  The Key values with AWS action step enables you to extract form data by sending a local file to
  the AWS Textract service, which returns the extracted key-value pairs.

- [OCR With AWS](https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-operations-ocr-with-aws)

  The OCR with AWS action step enables you to recognize the text in a document by sending a local
  file to the AWS Textract service, which returns the extracted values.

- [Queries With AWS](https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-operations-queries-with-aws)

  The Queries with AWS action step enables you to extract specific data from a document by
  specifying a query parameter so that the response contains the data you need, without having to
  apply further filtering on the JSON output to get the relevant values.

- [Signature Detection with AWS](https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-operations-signature-detection-with-aws)

  The Signature Detection with AWS action step enables you to detect single or multiple signatures
  in files such as PNG, JPEG, or PDF.

- [Tables With AWS](https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-operations-tables-with-aws)

  The Tables with AWS action step enables you to recognize the text values inside a table by sending
  a local file to the AWS Textract service, which returns the extracted values.

- [Translate With AWS](https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-operations-translate-with-aws)

  The translate with AWS action step enables you to use the Amazon Translate service to translate
  the specified text.

## See Also

- [Amazon Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html)

- [Amazon Textract](https://docs.aws.amazon.com/textract/latest/dg/what-is.html)

- [Amazon Translate](https://docs.aws.amazon.com/translate/latest/dg/what-is.html)
