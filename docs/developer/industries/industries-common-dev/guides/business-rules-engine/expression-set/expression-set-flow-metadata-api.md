---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5524869799421c576a8140e716e4661c9ef45e20c68dc3332882bf7548daec71
title: Flow for Expression Set
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/expression-set/expression-set-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/expression-set-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e719687e133a8c0887a01dbe8e30ff762dd2643a2c4c21599c37cc87e375d5a
products:
  - Industry Solutions
---

# Flow for Expression Set

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Business Rules Engine exposes additional actionType values for the FlowActionCall Metadata type. For more information on Flow and FlowActionCall metadata type, see [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm).

### actionType

- **Field Type**: InvocableActionType (enumeration of type string)
- **Description**: Required. The action type. Additional valid values only for Expression Set include:

  - `runExpressionSet`—Invoke an active expression set. This value is available in API version 55.0 and later.
