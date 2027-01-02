---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5db9845658de027d2bb296b7f64145a153523bff7749f631407b483b0116ce92
title: Flow for Accounting Subledger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/asl-dev-guide/guides/accounting-subledger-api/asl-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/asl-dev-guide/guide/asl-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26f007b68e28d86bf4a8b642f3991b26b4d0f015fad5b3bea6b99958ca17df3d
products:
  - Accounting Subledger
---

# Flow for Accounting Subledger

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Accounting Subledger exposes additional actionType values for the FlowActionCall Metadata type. For more information on Flow and FlowActionCall Metadata Type, see [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm).

### actionType

-   **Field Type**: InvocableActionType (enumeration of type string)
-   **Description**: Required. The action type. Additional valid values only for Accounting Subledger include:

    -   `generateTransactionJournals`—Generate transaction journal records. Available in API version 57.0 and later.

