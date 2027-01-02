---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Translate With AWS

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The translate with AWS action step enables you to use the Amazon Translate service to translate the
specified text.

See [Supported Languages](https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html)
for a list of languages that the Amazon Translate service supports.

## Inbound Variables

- **Text**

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

- **Detected Language**

  The detected language of the document’s text.

## Wizard

![50%](_images/translate-with-aws-wizard.png)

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

- **Text**

  The text to translate.

- **Language**

  The language of the source text to translate. Disabled if **Auto-Detect source language** is
  selected.

- **Target Language**

  The target language for the translation of the source text.

## See Also

- [Credentials for AWS](toolbox-aws-operations-credentials-for-aws)

- [Amazon Translate](https://docs.aws.amazon.com/translate/latest/dg/what-is.html)

- [Building JSONPath Expressions](building-jsonpath-expressions)
