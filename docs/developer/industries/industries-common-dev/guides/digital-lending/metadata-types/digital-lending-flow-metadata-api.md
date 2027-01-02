---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94dbaf59a6bca28a5e727c3e908c73111133be748050117cda50e06df39b0e2f
title: Flow for Digital Lending
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/digital-lending/metadata-types/digital-lending-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/digital-lending-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 930f9355644d8bf94f6ffae5bba6b9ce54de30fb8586021d24a6d3e3d072cd8e
products:
  - Industry Solutions
---

# Flow for Digital Lending

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Digital Lending exposes additional actionType values for the FlowActionCall Metadata type. For more information on Flow and FlowActionCall metadata type, see [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm).

### actionType

- **Field Type**: InvocableActionType (enumeration of type string)
- **Description**: Required. The action type. Additional valid values only for Digital Lending include:

  - `checkInContractDocumentVersion`—Check-in a contract document version.
  - `createClmContract`—Create a contract for a specified record.
  - `performContractAction`—Perform actions on a contract based on its status.
  - `sendContractForESignature`—Send a contract to specified recipients for e-signature.
