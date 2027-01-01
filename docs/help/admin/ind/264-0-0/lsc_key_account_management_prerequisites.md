---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e85a09a310ab0b489136c63c7851698f0185c59aac8a43c2556bc8c1562a116
title: Key Account Management Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_key_account_management_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bac358c932aaa1f6bdc2d8f8c91ddfa3335c4cce2b653179e1486c809c1caef
description: Review and complete the prerequisites for Key Account Management. Assign permissions, activate trigger handlers, and create object metadata cache configurations for offline access in the mobile app.
products:
  - Life Sciences
release: "264"
---
# Key Account Management Prerequisites

Review and complete the prerequisites for Key Account Management. Assign permissions, activate trigger handlers, and create object metadata cache configurations for offline access in the mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Permissions

Assign these permission sets to admins.

- Health Cloud Starter
- Life Sciences Commercial Admin

Assign these permission sets to users.

- Health Cloud Starter
- Life Sciences Key Account Management

## Trigger Handlers

To make sure the action plans and territory business plans work as intended, [activate these trigger handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.").

Account Plan Trigger Handlers

- AccountPlanDeleteChildrenHandler
- AccountPlanChangeStatusHandler
- SetSprintPercentCompleteHandler (action plan)
- SetAccObjectPercentCompleteHandler (action plan)
- SetAccPlanPercentCompleteHandler (account plan objective)
- AcctPlanObjDeleteChildrenHandler (account plan objective)

Territory Plan Trigger Handlers

- TerritoryBusPlanChangeStatusHandler
- TerritoryBusinessPlanDeleteHandler
- SetTerrBusPlanPrcntCompleteHandler (goal assignment)
- GoalAssignmentDeleteHandler (goal assignment)
- SetGoalAsgmtPercentCompleteHandler (action plan)
- AssessmentTaskDeleteAPItemHandler (assessment task)
- AssessmentTaskSharingHandler (assessment task)
- SetActionPlanPercentCompleteHandler (assessment task)

## Object Metadata Cache Configurations

To enable offline access to Key Account Management on the mobile, [create object metadata cache configurations](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.") of type Data for the following objects.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important In the Life Sciences Cloud mobile app, offline access to Account Plan, Account Plan Objective, and Action Plan records supports viewing and editing only. Only users who are online can create these records in the mobile app. When a user tries to create one of these records offline, the app shows a message that prompts them to check their internet connection, and the record isn't created.

Account Plan Objects

- Goal Definition
- Goal Definition Product
- Action Plan Template Assignment
- Action Plan Template
- Action Plan Template Version
- Action Plan Template Item
- Action Plan Template Item Value
- Account Plan
- Account Plan Objective
- Action Plan
- Action Plan Item
- Assessment Task
- Account Plan Stakeholder
- Account Plan Participant
- Account Plan Participant Stakeholder
- Participant Role
- Sprint

Territory Plan Objects

- Territory Business Plan
- Goal Assignment
- Action Plan
- Action Plan Template
- Action Plan Template Version
- Action Plan Item
- Assessment Task
- Action Plan Template Assignment
- Goal Definition
- Territory2
- Sprint

## Visit Linkage

For an action plan and task to be considered as complete, users link the Action Plan and Assessment Task records to a Visit record. To support searchibility and facilitate quick navigation from the Visit record to the associated plans and tasks, make sure you add the Action Plan and Assessment Task related lists to the Visit record page. See [Get Your Org Ready for Visit Management](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_get_ready.htm&release=264.0.0&type=5 "​​Before you get started with visits in Life Sciences Cloud for Customer Engagement, complete a few tasks to prepare your org for visit management features. These include ensuring your Life Sciences org meets the prerequisites and has the necessary permissions, page layouts, and core settings configured.").

#### See Also

- [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.")
- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")