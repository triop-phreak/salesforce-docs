---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69220728451f98eea1da16181136e98944548ed236b6c85d889950cc76764564
title: Flow for Lookup Tables
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/lookup-tables/lookup-tables-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/lookup-tables-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a7869d857e2999a81cf027453a586934ef286b52bdb9169385ad58a8a45b66b
products:
  - Industry Solutions
---

# Flow for Lookup Tables

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Business Rules Engine exposes additional actionType values for the FlowActionCall Metadata type. For more information on Flow and FlowActionCall metadata type, see [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm).

### actionType

- **Field Type**: InvocableActionType (enumeration of type string)
- **Description**: Required. The action type. Additional valid values only for Lookup Tables include:

  - `runDecisionMatrix`—Invoke a decision matrix in a flow. This value is available in API version 55.0 and later.
