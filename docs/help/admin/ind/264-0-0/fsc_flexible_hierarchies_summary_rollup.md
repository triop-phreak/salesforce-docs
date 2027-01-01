---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb7f38f0cae3113bc023c20f846d48f23a905a332cd231b6cd5c87bf707dcbc2
title: Summary Rollup Metrics in Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_summary_rollup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_summary_rollup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a23f5e765adad7b5424b16311cdf8d6304e3a0a0cc739ed67fbbcc1adda9a06
description: Understand how summary rollup metrics aggregate data across nodes in a flexible hierarchy so that your business users can make faster, data-backed decisions during live business reviews.
products:
  - Financial Services
release: "264"
---
# Summary Rollup Metrics in Flexible Hierarchies

Understand how summary rollup metrics aggregate data across nodes in a flexible hierarchy so that your business users can make faster, data-backed decisions during live business reviews.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Summary rollup metrics help business users visualize aggregated financial or business data across all levels of a flexible hierarchy. By configuring these metrics in a hierarchy type, you can show aggregate values, such as total opportunities or account balances, at every node. This gives your teams a clear picture of performance from individual contributors up to the top of the organization.

## How Summary Rollup Metrics Work

To plan and implement summary rollup metrics correctly, learn how their setup, configuration, and computation work together. Set up the four interconnected elements of summary rollup metrics in the correct order to prevent configuration errors and ensure that values appear correctly on hierarchy nodes.

  
| Element Type | Purpose | Setup Location |
| --- | --- | --- |
| Node Measure Type picklist value | Defines the business category to summarize, such as total opportunities or total account balance | Object Manager — Flexible Hierarchy Node Summary — Node Measure Type field |
| Summary Rollup Metric | Binds the node measure type to a hierarchy type to help end users view rollup values on nodes | Flexible Hierarchy Setup — Hierarchy type — Summary Rollup Metrics section |
| Data Processing Engine (DPE) definition | Computes node, child aggregate, and total values, and writes the results to Flexible Hierarchy Node Summary records using the same node measure type | Data Processing Engine Setup |
| Schedule-triggered flow | Runs the Data Processing Engine definition on a schedule to keep rollup values current | Flow Builder |

Flexible hierarchy node summary records store rollup metrics. Each node summary record captures three distinct aggregate values for a given node measure type.

- Node Value: The node directly contributes the individual value. For example, the total opportunity amount associated with a single account node.
- Child Aggregate Value: The combined value of all child nodes, excluding the node's own direct contribution. For example, the total opportunity amount across all child accounts, not counting the parent account itself.
- Total Value: The consolidated total for the node, combining the node's direct value with all child node contributions. For example, the total opportunity amount for a region, including all accounts under it and the region node itself.

## The Role of the Data Processing Engine

Summary rollup metrics require Data Processing Engine definitions to calculate values and write the results in flexible hierarchy node summary records. Schedule these definitions to run regularly to keep the hierarchy view up to date. You can create Data Processing Engine definitions either by using Data Cloud Runtime or CRM Analytics Runtime.

Depending on transform complexity, configure multiple key performance indicators (KPIs) in a single Data Processing Engine definition by grouping multiple fields and by using formulas to identify measure types. Alternatively, create individual Data Processing Engine definitions for each metric.

## Summary Rollup Metrics in Context

Cumulus Corporation is a sales organization that tracks total opportunity amounts across a regional hierarchy. Here's the hierarchy diagram that shows how summary rollup metric values flow through the hierarchy. The hierarchy includes a corporate parent node and child nodes for the North and South regions.

![Flexible Hierarchies Summary Rollup Context](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/flexible_hierarchies/fsc_flexible_hierarchies_summary_rollup.png)

- Parent Node (Cumulus Corporation): The corporate headquarters has no direct opportunities (node value). The South and North regions contribute $235,000 (child aggregate value), bringing the total opportunity pipeline to $235,000.
- South Region (Child Node 1): This region has $40,000 in direct opportunities (node value). Its branch offices contribute an additional $95,000 (child aggregate value), bringing the total value to $135,000.
- North Region (Child Node 2): This region has $100,000 in direct opportunities (node value). The total value remains $100,000, because it has no child nodes (child aggregate value: $0).
- Grandchild Nodes (Branch Offices): Branch Office 1 and Branch Office 2 have $50,000 and $45,000 in direct opportunities (node value), respectively. Their combined $95,000 rolls up into the South Region's child aggregate value.

The summary rollup for the Cumulus Corportation provides a complete, top-down view of total performance across the organization. Users can drill down at any level to instantly separate a node's direct contributions from its aggregate totals.

## Use Cases

Here are a few use cases for summary rollup metrics in a hierarchy context.

- Provides a real-time, consolidated view of business data across regions, business units, or account structures without building separate reports for each node.
- Identifies performance trends and gaps at any point in the hierarchy, enabling faster, data-driven decisions across the organization.