---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6a3d7ab4e2808caaa66ea1b201687ff66568f78b19a614cb3ffc318a574948d
title: Capabilities of the Data Processing Engine Debug App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_dpe_debug_capabilities.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_capabilities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f190d8372f66fbb2837cb6d6ace34baa23e8af0942345fd9d133108edd7c019
description: Use the Data Processing Engine Debug app to track the number of records that are processed by nodes in a Data Processing Engine (DPE) definition. Use the app also to visualize a DPE definition and to get a deeper understanding of the DPE definition’s structure.
products:
  - Manufacturing
release: "264"
---
# Capabilities of the Data Processing Engine Debug App

Use the Data Processing Engine Debug app to track the number of records that are processed by nodes in a Data Processing Engine (DPE) definition. Use the app also to visualize a DPE definition and to get a deeper understanding of the DPE definition’s structure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

## How Does the Data Processing Engine Debug App Work?

Track the number of records that are processed by a node

Associate debug nodes with existing nodes in a DPE definition to get the count of the records that pass through it.

To add debug nodes to a DPE definition, select the DPE definition on the Data Processing Engine Debug tab. Choose the nodes that you want to associate the debug nodes with. Then, download the modified file of the definition and upload it in the DPE builder.

Get a visual representation of a DPE definition

To visualize a DPE definition, select the DPE definition on the Data Processing Engine Debug tab.

## What Are the Benefits of Tracking the Number of Records Processed by a Node?

Track the number of records that pass through a node to:

- Monitor the performance of a DPE definition.
- Test new DPE definitions or new customizations in existing definitions.
- Plan how to extend and fine-tune a DPE definition.
- Examine the issues in a DPE definition.
- Track the flow of data across different nodes.
- Understand how interlinked nodes behave.
- Verify the filter conditions set in a Filter node.
- Check the count of the records that are transformed by the Join and Group and Aggregate nodes.
- Validate the results written back.

## What Are the Benefits of Visualizing a DPE Definition?

Visualize a DPE definition to:

- Get a high-level view of the nodes in a DPE definition and their connection.
- Track the different types of nodes and input variables.
- Understand the sequence of steps that the data is transformed in.
- Identify the nodes that you must associate debug nodes with.
- Plan how to optimize and extend a DPE definition.
- Investigate issues in a DPE definition.