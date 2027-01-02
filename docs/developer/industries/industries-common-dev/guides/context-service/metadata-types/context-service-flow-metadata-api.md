---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 001cd17dcc5215a99fba8bce0a55d026a4771fb897a42bd2bf8b085f0c86414f
title: Flow for Context Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/metadata-types/context-service-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/context-service-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 369b897aaa16b897686b4f0bbcba590dbbc998e6943fab6958588f09a9a7694f
products:
  - Industry Solutions
---

# Flow for Context Service

Represents the metadata associated with a flow. Use a flow to create an application that takes users through a series of pages to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Context Service exposes additional actionType values for the FlowActionCall Metadata type.

### actionType

- **Field Type**: InvocableActionType (enumeration of type string)
- **Description**: Required.

  The action type. Additional valid value only for Context Service include:

  - `deleteContextCache`—Deletes the context instance from the context cache using specified context ID. This value is available in API version 64.0 and later.
  - `queryContextTags`—Queries context instance tags associated with a context definition. This value is available in API version 64.0 and later.
  - `updateContextAttributes`—Updates attributes on the context instance using context tags. This value is available in API version 64.0 and later.
