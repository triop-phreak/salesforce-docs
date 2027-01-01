---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebab3efe91126b1d659b15292cdc5d6ded6d4beae2e4186f415fe76335b44579
title: Record Count of a Data Processing Engine Node
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_dpe_debug_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_dpe_debug_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12c5dafaf6d12bdae93e1fd439d88704e6df972c331a4ca8f0efd72d654fbabe
description: Use the Data Processing Engine Debug app to plan where to add the debug nodes in a Data Processing Engine definition, to add the debug nodes, to download the modified definition, and to view the number of records that go through the nodes.
products:
  - Manufacturing
release: "264"
---
# Record Count of a Data Processing Engine Node

Use the Data Processing Engine Debug app to plan where to add the debug nodes in a Data Processing Engine definition, to add the debug nodes, to download the modified definition, and to view the number of records that go through the nodes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

This example shows how you can use the Data Processing Engine Debug app.

## Understand the Requirements

Acme Partners is a manufacturing company that uses rebate programs to incentivize partners for their repeat business with the company. It uses the Data Processing Engine (DPE) to aggregate transactions for rebate payouts. The admin at Acme Partners has cloned and customized the Aggregate by Member DPE template to create a definition. The DPE definition aggregates transaction data for each member by rebate type and payout period.

To verify if the transaction data is accurately processed by the DPE, the admin wants to verify the count of records in some nodes. They use the Data Processing Engine Debug app to track the count of records for different nodes.

## Plan Where to Add Debug Nodes

To plan where to add the debug nodes in a DPE definition, the admin can view its visual representation or check its list of nodes. The admin decides to visualize the Acme Partners Aggregate by Member DPE definition.

![The Data Processing Engine Debug page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_eg_visual.png)

After the admin explores the nodes of the definition and their connections, they choose to add debug nodes to count the number of records that pass through these nodes:

- Transaction Journal (Data Source node type)
- Total Transaction Amount And Total Quantity (Group and Aggregate node type)

## Add the Debug Nodes to the Data Processing Engine Definition

Here’s how the admin adds the debug nodes to the DPE definition and downloads the modified definition. On the Data Processing Engine Debug tab, they specify:

- Data Processing Engine Definition: Acme Partners Aggregate by Member
- Nodes to which they add a corresponding debug node:
    - Transaction Journal (Data Sources node type)
    - Total Transaction Amount And Total Quantity (Groups and Aggregates node type)

They download the JSON file of the modified DPE definition.

![The Data Processing Engine Debug page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_eg_nodes.png)

## Upload the Data Processing Engine Definition and Run It

The admin uploads the modified JSON file of the DPE definition that contains the debug nodes in the DPE builder.

![images/mfg\_dpe\_debug\_eg\_upload.png](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_eg_upload.png)

They activate the DPE definition and run it by using the Rebate Orchestration 2 flow.

## View the Node Metrics

After the DPE definition is run, the admin can view the count of records that pass through the nodes that the debug nodes were associated with. They open the record for the Transaction Journal node and see that 25 records passed through it.

![images/mfg\_dpe\_debug\_eg\_tj\_count.png](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_eg_tj_count.png)

Then, they open the record for the Total Transaction Amount and Total Quantity node and see that seven records passed through it.

![images/mfg\_dpe\_debug\_eg\_tj\_count.png](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_dpe_debug_eg_totals_count.png)