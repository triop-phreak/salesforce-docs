---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a52dfc09d30911c4fb564d084af3d160d88a7b23e5ca71d77218582be9b75cc0
title: Flow for Discovery Framework
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/discovery-framework-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/discovery-framework-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da331b86621d1d801707b0d023f70111afb240c330cdbc9ae19167b1c6ae25f4
products:
  - Industry Solutions
---

# Flow for Discovery Framework

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Discovery Framework exposes additional actionType values for the FlowActionCall Metadata type. For more information on Flow and FlowActionCall metadata types, see [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm).

### actionType

- **Field Type**: InvocableActionType (enumeration of type string)
- **Description**: Required. The action type. Additional valid values only for Discovery Framework include:

  - `getAssessmentResponseSummary`—Invoke the Get Assessment Response Summary action. This value is available in API version 57.0 and later.
