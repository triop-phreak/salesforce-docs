---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 626c378d8601c58eca3d30a1728dd3bead41828d8f60144da02621b19eb82574
title: ERP Docs with AWS
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-aws-operations-erp-docs-with-aws.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-operations-erp-docs-with-aws
source_site: docs.mulesoft.com
content_type: documentation
content_hash: fc71f1ebe948a2ef01d5ad88368c50b380e1761f5d02cb9211d73f2f64dd8a1e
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

# ERP Docs with AWS

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The ERP Docs with AWS enables you to use Amazon Textract to analyze invoices and receipts to extract
relevant data.

This action step processes the document in a synchronous fashion (Amazon does not store the
document) and automatically converts PDF files to PNG images. You can adjust the fidelity of the
conversion in the properties grid.

## Inbound Variables

- **Directory Path**

- **File Name**

- **Password**

- **Read text from page**

- **Read text to page**

- **AWS Credentials**

  Or, if **Use custom settings** is activated in the wizard:

  - **Client Id**

  - **Client Secret**

  - **Session Token**

  - **Use Session Token**

  - **Region Endpoint**

- **Json Path**

## Outbound Variables

- **Raw Text**

  The extracted raw text of the document.

- **Normalized Json**

  The parsed result based on the normalized result and defined Json path.

- **Raw Json**

  The complete AWS response.

## Wizard

![50%](/mulesoft/current/en-us/rpa-builder/latest/_images/erp-docs-with-aws-wizard.png)

- **Authentication Settings**

  The AWS credentials to use for authentication

  - **Pin credentials**

    Use this option to reference an existing **Credentials for AWS** configuration.

  - **Use custom settings**

    Use this option to manually specify an AWS **Cliend ID**, **Client Secret**, **Region
    Endpoint**, and **Session Token** for this action step.

- **Response settings**

  - **JsonPath Expression**

    The Json path to the property of the response object.

- **File Settings**

  - **Directory path**

    The path to the directory where the file is located.

  - **File name**

    The name of the file to analyze. Supported file types: PDF, JPEG, and PNG.

- **PDF Settings**

  These settings show when the selected file is a PDF.

  - **Automatically detect the best quality for conversion**

    Disable this option to manually adjust the image quality.

  - **Image Quality**

    Specifies the quality of the image created from the PDF. The value ranges from `10` (lowest
    quality) to `100` (highest quality).

    This property is not available in the Wizard.

  - **PDF file is password protected**

    Specifies if the selected PDF file is password protected. When selected, specify the password to
    open the file in the **Password to open PDF file** filed.

  - **Read entire file**

    Instructs the service to read the entire file.

  - **Read page range**

    Instructs the service to read the selected range of pages.

    - **From page**

      Specify from which page the service starts reading the file.

    - **To page**

      Specifies until which page the service reads the file.

    - **Read to end of file**

      Instructs the service to continue reading until the end of the file.

## See Also

- [Credentials for AWS](https://docs.mulesoft.com/rpa-builder/latest/toolbox-aws-operations-credentials-for-aws)

- [Amazon Textract: Analyzing Invoices and Receipts](https://docs.aws.amazon.com/textract/latest/dg/invoices-receipts.html)

- [Building JSONPath Expressions](https://docs.mulesoft.com/rpa-builder/latest/building-jsonpath-expressions)
