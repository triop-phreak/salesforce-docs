---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a088e60872d0da7e626a27961e5b4c296721dd9d5790e84d0039a40e6845a49a
title: Flow for Automotive Cloud
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/auto-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/auto-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3498a34fcdbba9d5be837a85046ad274f4ceb6efb05faf5256e536d1fc616e88
products:
  - Automotive
---

# Flow for Automotive Cloud

Represents the metadata associated with a flow. With Flow, you can create an application that navigates users through a series of screens to query and update records in the database. You can also execute logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Automotive Cloud exposes additional actionType values for the FlowActionCall Metadata type. For more information on Flow and FlowActionCall Metadata Type, see [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm).

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`actionType`|InvocableActionType (enumeration of type string)|Required. The action type. Additional valid values only for Automotive Cloud include:<ul><li>`replenishInventoryUsingPolicy`—Executes inventory policy to identify stock shortages, determine the optimal source location, and automate replenishment. Available in API version 65.0 and later.</li><li>`scheduleSvcApptActnblEvntOrch`—Creates service appointments in response to actionable events by identifying work type and assigning service territories. Available in API version 63.0 and later.</li><li>`transformMfgProgramForecasts`—Submits a message to a queue service to asynchronously process and transform manufacturing program forecasts. Available in API version 64.0 and later.</li></ul>|

