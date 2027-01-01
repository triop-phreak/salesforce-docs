---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 191a0885147cbbf06e035384a22548edf7c0c32c77ef119012e75488a6e00cd7
title: Changed Objects in Dynamic Revenue Orchestrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_dro_new_and_changed_objects_in_dynamic_revenue_orchestrator.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_new_and_changed_objects_in_dynamic_revenue_orchestrator.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c56fbc8d5b42137440879f4cc4e73a94237c31f5c56639ae1f3e75b4b9e29716
description: Do more with these changed Dynamic Revenue Orchestrator objects.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Changed Objects in Dynamic Revenue Orchestrator

Do more with these changed Dynamic Revenue Orchestrator objects.

Identify the condition for executing the product fulfillment decomposition.

Use the new Condition field on the existing ProductFulfillmentDecompositionRule object.

Identify the condition for executing the product fulfillment scenario.

Use the new Condition field on the existing ProductFulfillmentScenario object.

Identify the condition for executing the fulfillment step.

Use the new ExecuteOnCondition field on the existing FulfillmentStepDefinition object.

Identify the condition for resuming the paused fulfillment step.

Use the new ResumeOnCondition field on the existing FulfillmentStepDefinition object.

Identify the condition for executing the fulfillment task assignment rule.

Use the new ConditionData field on the existing FulfillmentTaskAssignmentRule object.

Identify the action to be performed on the asset fulfillment decomposition record.

Use the new Action field on the existing FulfillmentLineSourceRel object.

Identify if internal jobs are allowed to activate the related fulfillment asset.

Use the new IsUsedForFulfmtAssetActivation field on the existing AssetFulfillmentDecomp object.