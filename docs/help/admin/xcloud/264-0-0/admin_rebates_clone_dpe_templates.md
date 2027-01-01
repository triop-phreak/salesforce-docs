---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f975b6345b0e2f8ecd86b9963d4f9e41198a6dad709cd2660f3116429db660ee
title: Manage Data Processing Engine Definitions for Rebate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_clone_dpe_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_clone_dpe_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4da1bee8d7871113818f19ed4997dc6e15046c8e29329d4984749b398a7719a
description: Clone and use the data processing engine definitions for Rebate Management as-is, extend them to meet your business needs, or create definitions from scratch. To use a definition for a rebate type, activate the definition.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Manage Data Processing Engine Definitions for Rebate Management

Clone and use the data processing engine definitions for Rebate Management as-is, extend them to meet your business needs, or create definitions from scratch. To use a definition for a rebate type, activate the definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

## Clone Data Processing Engine Templates

Clone the Data Processing Engine templates readily available with Rebate Management. When you clone a template, the cloned definition can be activated and used as the calculation definition in a rebate type for rebate processing. You can customize the cloned definition to add or edit the nodes, aggregation logic, and variables.

The Insert Orders to Journals is also automatically available in the org, but the Process Type is Standard. If you want to use this definition as a calculation definition in a rebate type, make sure you change the Process Type to Rebates when you clone it.

## Create Custom Data Processing Engine Definitions

Create a Data Processing Engine definition from scratch if the predefined templates don’t meet your requirements. When creating a data processing engine definition, for Process Type, select Rebates. Ensure that the source objects used in the definition are available in the org and that you have Read and Create permissions for the objects.

If the data source objects used in the definition require access to Setup objects, ensure they’re enabled. For example, from Setup in Order Settings, enable Order if Order is a data source object.

You can’t modify a data processing engine definition that’s selected as the calculation definition for an active rebate type record.

For detailed instructions, see [Create a Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_create.htm&language=en_US).

## Activate a Data Processing Engine Definition

Only active Data Processing Engine definitions can be used in a rebate type. The admin can clone and customize any of the predefined Data Processing Engine templates that come with Rebate Management, and activate the cloned definitions.

You can run an active definition with Flow Builder, or from within the Data Processing Engine builder. The Rebate Orchestration Flow includes Action elements for data processing engine jobs. Based on how frequently the flow is scheduled, the associated data processing engine definitions are run. If you run a definition from within the builder, define input variables specific to that definition.

For detailed instructions, see [Activate Your Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_activate.htm&language=en_US).

## Prevent Data Processing Engine Issues Due to Missing Eligibility Fields

To ensure successful execution of a Data Processing Engine run, include all fields referenced in the eligibility criteria of a Program Rebate Type in every custom node that processes those fields. When fields used in eligibility filters, such as AccountId, aren't propagated from the source data node through all intermediate nodes, the Data Processing Engine may not process the data as intended. For smooth execution, ensure that:

- All required fields are selected in the source data node.
- The fields are included in every intermediate node along the data path.
- The fields are available in all custom nodes that apply the eligibility rules.

![The eligibility screen for a Program Rebate Type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/rebate_eligibility.png)

![The AccountId field in a join node](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/DPE_fields.png)

## Additional Learning Resources for Data Processing Engine

Learn more about how to best use Data Processing Engine.

 
| Resource | Description |
| --- | --- |
| [Data Processing Engines with Rebate Management](https://trailhead.salesforce.com/en/content/learn/modules/data-processing-engine-in-rebate-management) | A Trailhead module that demonstrates how you can customize a DPE definition for a rebate use case. |
| [Permissions to Work with Data Processing Engine](https://help.salesforce.com/s/articleView?id=sf.concept_data_processing_engine_permission.htm&language=en_US) | Information on permission sets and object access required for user profiles when you use DPE. |
| [Run a Data Processing Engine Definition with Flows](https://help.salesforce.com/s/articleView?id=ind.dpe_run.htm&type=5&language=en_US) | Task-based topic on how you can run DPE definitions with Flow Builder. |
| [Track Your Data Processing Engine Usage](https://help.salesforce.com/s/articleView?id=ind.dpe_usage.htm&type=5&language=en_US) | Information on the type of data you can track with Data Pipelines. |
| [Monitor Your Data Processing Engine Definition Runs](https://help.salesforce.com/s/articleView?id=ind.dpe_monitor.htm&type=5&language=en_US) | Topic explaining how to use Monitor Workflow Services to track the progress of your DPE runs. |
| [Data Processing Engine Best Practices](https://help.salesforce.com/s/articleView?id=ind.dpe_best_practice.htm&type=5&language=en_US) | Pointers on how to improve your experience working with DPE. |
| [Data Processing Engine Limits](https://help.salesforce.com/s/articleView?id=ind.dpe_limits.htm&type=5&language=en_US) | Considerations to keep in mind when you use DPE. |
| [Troubleshoot Data Processing Engine Issues](https://help.salesforce.com/s/articleView?id=ind.dpe_troubleshoot.htm&type=5&language=en_US) | Self-help for resolving errors in DPE. |
| [Data Processing Engine Data Model](https://developer.salesforce.com/docs/atlas.en-us.rebates_api_devguide.meta/rebates_api_devguide/batch_data_model.htm) | Architecture topic explaining object relationships in DPE. |
| [Create definitions using Metadata API](https://developer.salesforce.com/docs/atlas.en-us.rebates_api_devguide.meta/rebates_api_devguide/dpe_metadata.htm) | A developer doc that explains how you can create a DPE definition by using APIs. |
| [Run a Definition by Using a Custom Invocable Action](https://developer.salesforce.com/docs/atlas.en-us.rebates_api_devguide.meta/rebates_api_devguide/dpe_actions_parent.htm) | A developer doc that explains how you can run a DPE definition with an invocable action. |
| [Know When a Definition Run is Complete by Using a Platform Event](https://developer.salesforce.com/docs/atlas.en-us.rebates_api_devguide.meta/rebates_api_devguide/sforce_api_objects_batchjobstatuschangedevent.htm) | A developer doc that explains how you can get notified when a DPE definition run is complete. |
| [Get Member Details from Transaction Journals When Loyalty Management and Rebate Management Are Enabled](https://help.salesforce.com/s/articleView?id=xcloud.member_details_loyalty_rebate_flow.htm&type=5&language=en_US) | Critical information for orgs where both Loyalty Management and Rebate Management are enabled. |

#### See Also

- [Run a Data Processing Engine Definition in Flows](https://help.salesforce.com/s/articleView?id=ind.dpe_run.htm&type=5&language=en_US)