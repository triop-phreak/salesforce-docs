---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf13df6a91e8937d4dfa27366d81c18d90cd5277074afd83970c7937e3f0805f
title: Considerations for Life Sciences Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_workflow_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab01143bf13e4100b4a42160901aec0a98cf6c87f2758fb7b29c6443aa37dfe6
description: When you configure a Life Sciences workflow, keep these considerations in mind.
products:
  - Life Sciences
release: "264"
---
# Considerations for Life Sciences Workflows

When you configure a Life Sciences workflow, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Conflicting Workflow Paths for Parent and Child Objects

When two separate workflow paths control the record's permissions, the most restrictive permissions apply. Two workflow paths can control permissions to an object record at the same time when:

- A parent object's workflow path applies a child stage operation for the child object.
- The child object has its own workflow path and stage operation.

For example, you can have separate workflow paths for the Inquiry object and the child Inquiry Question object. The Inquiry Question workflow path includes a stage operation that grants users only the Delete permission when the response status is Responded. The Inquiry workflow path includes a child stage operation that grants users the Create, Edit, and Delete permissions on Inquiry Question records when the response status is Responded or Not Responded. Because the Inquiry Question workflow path is more restrictive, users can't create or edit Inquiry Question records with a Responded status.

## Workflow Paths for Objects with Record Types

For objects with record types, the workflow paths that you configure determine users' ability to create, edit, and delete records.

- If the object has no workflow path configured, users can create, edit, and delete records of any record type.
- If a workflow path exists that was created before record types were added to the object, the workflow applies to all record types, because the path has no record type assigned.
- If at least one workflow path is configured for a specific record type, all other record types without a configured workflow path are locked. Users who try to create, edit, or delete records for object types without a configured workflow path receive an error message.

To determine the stages in the workflow path, [select the picklist values](https://help.salesforce.com/s/articleView?id=platform.editing_picklists_for_record_types_and_business_processes.htm&language=en_US) to use for the workflow's controlling field on each record type.

## Workflow Permission Enforcement on Stage Objects

Creating a workflow path for an object turns on the IsControlledByStagePath field for the stage object record automatically to enforce workflow-based permissions. With this field enabled, the StagePathPermissionsHandler trigger handler determines whether users can create, edit, or delete records based on the active workflow configuration. When IsControlledByStagePath is turned off, standard Salesforce object permissions apply.

When you delete a workflow or set it to inactive, IsControlledByStagePath remains enabled unless you activated the LifeSciStagePathCtrlByHandler and LifeSciStageOpCtrlByHandler trigger handlers. If users receive permission errors when they try to create, edit, or delete records, follow these steps to check whether a deleted or inactive workflow is blocking access:

- Verify that the object has no active workflow path configured.
- Turn off IsControlledByStagePath on the LifeSciStageObject record.
- Turn on the LifeSciStagePathCtrlByHandler and LifeSciStageOpCtrlByHandler trigger handlers to turn off IsControlledByStagePath automatically for other objects. See [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.").

## Workflow Path Stages

Each workflow stage requires at least one stage operation. If a stage doesn't have a stage operation:

- Users can't create, update, or delete records when the record is at that stage.
- The stage doesn't appear in the progress bar at the top of the record detail page.

## Workflow Path Field Lengths

Text fields in the workflow path support a maximum length of up to 255 characters. With this length limit, you can reference parent objects in the workflow path, for example, in stage operation conditions.

## Stage Operation Condition Field Paths

When you define a stage operation condition, the field path selector supports only one polymorphic relationship field per condition.

## Stage Operation Priority

When a workflow stage has multiple operations, a record in that stage can meet the conditions for more than one operation. To make sure that the workflow applies the correct operation and grants users the correct permissions, assign each operation a priority.

For example, the new stage in the Inquiry workflow path has two operations:

- Inquiry New Stage Operation 1" has condition "City==San Francisco AND State==CA"
- Inquiry New Stage Operation 2" has condition "State==CA"

A new inquiry record in San Francisco, California, meets both conditions. Assign the higher priority to Operation 1 to grant users those permissions.

## Workflow Record Update Actions

When a user runs a Record Update action, the action runs in this order.

- The validation script runs.
- The window opens where users can review, update, and save changes to other object fields. For example, a window opens where a user can enter additional information about why they're canceling an inquiry.
- The primary record is updated.
- The platform event fires.

## Record Updates Outside Workflow Actions

Workflow action validation and workflow record permissions are different mechanisms. Custom checklist and validation scripts run through the workflow action experience. An API update, import, or integration write doesn't automatically execute those scripts merely because it changes the controlling field.

For an integration, define which transitions and readiness rules must be enforced on the server, and implement those checks on the write path. Also review the execution user's permissions, record access, and any configured trigger-handler bypasses. Other applicable Salesforce validations continue to apply.

In Event Management, Experience Cloud uses data integration rather than direct placement of the Life Sciences Event Workflow component. Updating a managed event status through the data integration isn't the same as invoking the configured workflow action.

The Life Sciences Cloud mobile app evaluates supported local behavior on the device. Customer server automation runs when changes synchronize with Salesforce. Account for this timing when designing validations and integrations. See [Supported Automation Features in Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_supported_platform_features_components.htm&release=264.0.0&type=5 "Learn which automation features Life Sciences Cloud supports in Lightning Experience and which automation features the Life Sciences Cloud mobile app supports. Also, learn which Salesforce Platform features, Lightning templates, and standard Lightning page components the Life Sciences Cloud mobile app supports.").