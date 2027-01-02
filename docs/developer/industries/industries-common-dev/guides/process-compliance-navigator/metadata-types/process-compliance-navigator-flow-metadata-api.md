---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8ca1ba320809ae675392b847b906b3ebbc698a7a52eb75efe2e1b8cadb8fd42
title: Flow for Process Compliance Navigator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/metadata-types/process-compliance-navigator-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/process-compliance-navigator-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8a540f23eb0d53e68f10ed4d50b170d67335ea34884bb9946b6e91866eab139
products:
  - Industry Solutions
---

# Flow for Process Compliance Navigator

Represents the metadata associated with a flow. Use a flow to create an application that takes users through a series of pages to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Process Compliance Navigator exposes additional actionType values for the FlowActionCall Metadata type.

### actionType

- **Field Type**: InvocableActionType (enumeration of type string)
- **Description**: Required.

  The action type. Additional valid value only for Process Compliance Navigator include:

  - `evalCmplValidationProcedure`—Evaluate a compliance validation procedure, and create a procedure evaluation API response.
  - `evalCmplVldProcedureAsync`—Asynchronously evaluate a compliance validation procedure and create a procedure evaluation job ID.
  - `retrieveCmplAsyncEvalJobDtl`—Get the job details for an asynchronous compliance evaluation.
