---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8e17e9eefc37fdfcc21b65ed428d32c7f487059e1c76cd641506c676d3b93c6
title: Manage Data Processing Engine Definitions for Price Protection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm-pp-manage-dpe-def.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm-pp-manage-dpe-def.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1dc08ad6aed2d14ec56e4452c906b2aee4aa8c49eda8127f2702a4feff532249
description: Clone and use the data processing engine definitions for Price Protection as-is, extend them to meet your business needs, or create definitions from scratch. To use a definition, you must activate it.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Manage Data Processing Engine Definitions for Price Protection

Clone and use the data processing engine definitions for Price Protection as-is, extend them to meet your business needs, or create definitions from scratch. To use a definition, you must activate it.

## Clone Data Processing Engine Templates

Clone the Data Processing Engine templates readily available with Price Protection. When you clone a template, the cloned definition can be activated and used to detect product price changes. You can customize the cloned definition to add or edit the nodes, aggregation logic, and variables.

## Create Custom Data Processing Engine Definitions

Create a Data Processing Engine definition from scratch if the predefined templates don’t meet your requirements. Ensure that the source objects used in the definition are available in the org and that you have Read and Create permissions for the objects.

If the data source objects used in the definition require access to Setup objects, ensure they’re enabled. For example, from Setup in Order Settings, enable Order if Order is a data source object.

For detailed instructions, see [Create a Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_create.htm&language=en_US).

## Activate a Data Processing Engine Definition

The admin can clone and customize any of the predefined Data Processing Engine templates that come with Price Protection, and activate the cloned definitions.

You can run an active definition with Flow Builder, or from within the Data Processing Engine builder. Based on how frequently the flow is scheduled, the associated data processing engine definitions are run. If you run a definition from within the builder, define input variables specific to that definition.

For detailed instructions, see [Activate Your Data Processing Engine Definition](https://help.salesforce.com/s/articleView?id=ind.dpe_activate.htm&language=en_US).

## Additional Learning Resources for Data Processing Engine

Learn more about how to best use Data Processing Engine.

 
| Resource | Description |
| --- | --- |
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

- **[Data Processing Engine Template for Price Protection](https://help.salesforce.com/s/articleView?id=xcloud.chrm-pp-dpe-template.htm&release=264.0.0&type=5)**  
    Price Protection has a Data Processing Engine (DPE) that helps you transform data that’s available in your Salesforce org and writes back the transformation results as new or updated records. You can transform the data for standard and custom objects using Data Processing Engine definitions. After you set up a Data Processing Engine, you can use a flow to run it. Each run can be tracked using Monitor Workflow Services.