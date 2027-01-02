---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b63bf2a8be25a7110058aed59507cf1940314330c254834df2fabe53db52d08
title: Flow for Identity Verification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/identity-verification/identity-verification-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/identity-verification-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5bfb232b7b26ac905fc5a1d483061e28e3350fa3080df5a04931bdf06b3ea33e
products:
  - Industry Solutions
---

# Flow for Identity Verification

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Identity Verification exposes additional actionType values for the FlowActionCall Metadata type. For more information on Flow and FlowActionCall metadata type, see [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm).

### actionType

- **Field Type**: InvocableActionType (enumeration of type string)
- **Description**: Required. The action type. Additional valid values only for Identity Verification include:

  - `saveMemberVerificationSteps`—Saves the customer verification data for auditing purposes when the identity verification flow is run. This value is available in API version 56.0 and later.
