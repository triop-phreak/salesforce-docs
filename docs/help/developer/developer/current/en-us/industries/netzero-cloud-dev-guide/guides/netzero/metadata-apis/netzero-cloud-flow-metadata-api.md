---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c233a2f59460e94ad2c3cc32b1431ff922f62b9703b802f1fae0a0af7d46d23
title: Flow for Net Zero Cloud
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/metadata-apis/netzero-cloud-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-cloud-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abf65369a4e2bc0fead7d369cc49386055d33e584421110598dda930ee6e22b3
products:
  - Net Zero
---

# Flow for Net Zero Cloud

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

**See Also**  


-   [*Metadata API Developer Guide*: Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm)

## FlowActionCall

Net Zero Cloud exposes additional actionType values for the FlowActionCall Metadata type.

### actionType

-   **Field Type**: InvocableActionType (enumeration of type string)
-   **Description**: Required.

    The action type. Additional valid value only for Net Zero Cloud include:

    -   `dstrEnergyAttrCertCredits`—Distribute energy attribute certificate credits to claim the renewable electricity usage in stationary asset energy use records.

