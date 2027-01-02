---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4c7dc97b3de8bb1b1b98ad75988d365b8d97f367c32223dddb268faa0c98507
title: Flow for Omnistudio
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/omnistudio/metadata-types/omnistudio-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/omnistudio-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a01de26747ec898fd32db1cc0c204039f4613775214ff79b6847092e01a05cf0
products:
  - Industry Solutions
---

# Flow for Omnistudio

Represents the metadata associated with a flow. Use a flow to create an application that takes users through a series of pages to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Omnistudio exposes additional actionType values for the FlowActionCall Metadata type.

### actionType

- **Field Type**: InvocableActionType (enumeration of type string)
- **Description**: Required.

  The action type. Additional valid value only for Omnistudio include:

  - `executeIntegrationProcedure`—Executes an Integration Procedure with Agentforce configured. Available in API version 64.0 and later.
