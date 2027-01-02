---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bd4031b7be16ba558cb87127b2680c6c5c5449dbb38017446328c4bca9129b9
title: Flow for Advanced Approvals
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/advanced-approvals/metadata-types/advanced-approvals-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/advanced-approvals-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 166a731e58606369ce5d468d752a996912d1f2f99954235d3d087b4db38594e5
products:
  - Revenue Cloud
---

# Flow for Advanced Approvals

The flow for Advanced Approvals represents the metadata associated with a flow. With Flow, you can create an application that takes users through a series of pages to query and update the records in the database. You can also run logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Advanced Approvals exposes additional actionType values for the FlowActionCall metadata type.

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`actionType`|InvocableActionType (enumeration of type string)|Required. The action type. Additional valid values for Advanced Approvals are `cancelApprovalSubmission`—Cancels an approval submission and all child approval work items that haven't been completed. You can also add comments about why the approval admin made the cancellation. Added in API version 62.0 and later; `overrideApprovalWorkItem`—Update an approval work item status with the approval admin decision and any comments that the approval admin added. Added in API version 62.0 and later; `reassignApprovalWorkItem`—Reassign an approval work item that hasn't been completed. You can also add comments about why the approval admin reassigned the approval work item. Added in API version 62.0 and later; `recallApprovalSubmission`—Recall an approval submission that isn't completed. You can also add comments that the submitter or approval admin made the recall. Added in API version 62.0 and later; `reviewApprovalWorkItem`—Update an approval work item status with the assignee or reviewer's decision and any comments that the assignee or reviewer added. Added in API version 62.0 and later; or `getPreviousRelaRecDetails`—Get the related record details submitted for approval before the current approval submission. The details are required for approval steps that use custom logic for auto-approvals. Added in API version 66.0 and later.|

