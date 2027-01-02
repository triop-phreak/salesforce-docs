---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Retrieve Results from MuleSoft IDP

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Retrieve the results of a document processed with MuleSoft IDP. To run this action step, provide an
Execution ID, generated during the execution of the Submit Document to MuleSoft IDP action step. The
Execution ID links this action step with a document action execution to define which results to
retrieve.

Calls to IDP from RPA Builder consume automation credits per page processed in addition to the bot
minutes consumed by the RPA process. See
[Automation Credits Usage and Rates](../../usage-home/automation-credits-usage-and-rates) for
conversion rates and usage details.

## Before You Begin

Before you begin using this action step, ensure that:

- Your Anypoint user account has the Build Actions permission.

- You have the Execution ID generated from a Submit Document to MuleSoft IDP action step.

- You have IDP document actions published in your organization.

  See [Publishing Document Actions](../../idp/publishing-document-actions) for additional
  information.

- You have a connected app configured to access IDP.

  See
  [Processing Documents and Retrieving Results With RPA](../../idp/automate-document-processing-with-rpa)
  for configuration instructions.

## Properties

This action step has no properties other than **Common** and **Timing**. See
[Common Properties](common-properties) for further details.

## Inbound Variables

- **Client ID**

  Client ID of the connected app configured to call IDP

- **Client Secret**

  Client Secret of the connected app configured to call IDP

- **Connected App Credentials**

  Pin credentials containing the Client ID and Client Secret of the connected app configured to call
  IDP

- **Execution ID**

  Execution ID of the document processing operation

- **Action ID**

  ID of the published document action to call.

- **Action Version**

  Version of the referenced document action.

- **Anypoint URL**

  URL of the Anypoint organization that published the IDP document actions to call.

- **Organisation ID**

  ID of the Anypoint organization that published the IDP document actions to call.

## Outbound Variables

- **Status**

- **JSON Result**

## Wizard

Specify a combination of **Execution ID**, **Action**, and **Action Version** to query the results
of that execution. These lists populate with the available document actions that your organization
has published in IDP. Ensure you specify the same **Action** and **Action Version** used in the
Submit Document to MuleSoft IDP configuration that generated the **Execution ID** you are checking.

Then, select the connected app credentials to use when connecting to IDP. You can use Pin
credentials that you configured or specify the **Client ID** and **Client Secret** manually in the
wizard.

## See Also

- [Submit Document to MuleSoft IDP](toolbox-mulesoft-idp-submit-document-to-mulesoft-idp)

- [Permissions in Anypoint Platform](../../access-management/managing-permissions)
