---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b7887f12e88ec382bd14caf1f9d26978d256a9fd034b497e9f918dd9bb987516
title: Submit Document to MuleSoft IDP
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-mulesoft-idp-submit-document-to-mulesoft-idp.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-mulesoft-idp-submit-document-to-mulesoft-idp
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 057fd560cb716c4a727b7568481bd3984297d65bdbc2c2760fd17aaeb6462137
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.6"
latest: false
---
---
product: RPA Builder
version: 6.6
---

# Submit Document to MuleSoft IDP

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Send documents to MuleSoft IDP and process them with your published document actions. Each execution
generates an execution ID that you must use when you run the Retrieve Results from MuleSoft IDP
action step to query the results of said execution.

Calls to IDP from RPA Builder consume automation credits per page processed in addition to the bot
minutes consumed by the RPA process. See
[Automation Credits Usage and Rates](https://docs.mulesoft.com/usage-home/automation-credits-usage-and-rates) for
conversion rates and usage details.

## Before You Begin

Before using this action step, ensure that:

- Your Anypoint user account has the Build Actions permission.

- You have IDP document actions published in your organization.

  See [Publishing Document Actions](https://docs.mulesoft.com/idp/publishing-document-actions) for additional
  information.

- You have a connected app configured to access IDP.

  See
  [Processing Documents and Retrieving Results With RPA](https://docs.mulesoft.com/idp/automate-document-processing-with-rpa)
  for configuration instructions.

## Properties

This action step has no properties other than **Common** and **Timing**. See
[Common Properties](https://docs.mulesoft.com/rpa-builder/6.6/common-properties) for further details.

## Inbound Variables

- **Directory Path**

  Path to the directory where the file to submit is located

- **File Name**

  Name of the file to submit

- **Client ID**

  Client ID of the connected app configured to call IDP

- **Client Secret**

  Client Secret of the connected app configured to call IDP

- **Connected App Credentials**

  Pin credentials containing the Client ID and Client Secret of the connected app configured to call
  IDP

- **Execution ID**

  Execution ID of the document processing operation

## Outbound Variables

- **Success**

- **ExecutionID**

## Wizard

Start by selecting the **Action** and the **Action Version** to call from IDP. These lists populate
with the available document actions published by your organization in IDP.

Then, specify the **Directory path** and **File name** of the file to submit to IDP for processing
with the selected document action.

Finally, specify the connected app credentials to use when connecting to IDP. Either use the
previously configured Pin credentials or specify the **Client ID** and **Client Secret** manually in
the wizard.

## See Also

- [Retrieve Results from MuleSoft IDP](https://docs.mulesoft.com/rpa-builder/6.6/toolbox-mulesoft-idp-retrieve-results-from-mulesoft-idp)

- [Permissions in Anypoint Platform](https://docs.mulesoft.com/access-management/managing-permissions)
