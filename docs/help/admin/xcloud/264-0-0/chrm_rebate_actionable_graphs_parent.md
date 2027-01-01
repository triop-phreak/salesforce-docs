---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23c4ba61762372b19d54baa291ef5c32425cb302dd780b4c17e65331adfc1e50
title: Actionable Relationship Center in Rebate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_rebate_actionable_graphs_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_rebate_actionable_graphs_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffdf27327a7c204d135ee5f7d719982ccb5dbe3ed46d4155b9831a5d7f171505
description: Get insights into rebate relationships using two prebuilt templates in the Actionable Relationship Center (ARC). Start from transaction journals with the Rebate Payouts Overview, or from member payouts with the Payout Explainability Overview, and track how each transaction and aggregate contributes to total payouts. ARC graphs are fully visible only when aggregate items are generated for a particular payout. Without these items, the graphs provide an incomplete view. Gain a clear understanding of the underlying data dependencies and the connections that drive overall rebate outcomes.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Actionable Relationship Center in Rebate Management

Get insights into rebate relationships using two prebuilt templates in the Actionable Relationship Center (ARC). Start from transaction journals with the Rebate Payouts Overview, or from member payouts with the Payout Explainability Overview, and track how each transaction and aggregate contributes to total payouts. ARC graphs are fully visible only when aggregate items are generated for a particular payout. Without these items, the graphs provide an incomplete view. Gain a clear understanding of the underlying data dependencies and the connections that drive overall rebate outcomes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled. Requires the Agentforce for Manufacturing add-on or included in Agentforce 1 Manufacturing Edition, assigned to each user.</td></tr></tbody></table>

ARC Graph Overview

- Nodes: Represent Salesforce records, such as Transaction Journals and Member Payouts.
- Lines: Indicate relationships or contribution links.
- Visual cues: Node colors, shapes, and hover tooltips help identify record types, statuses, and key information.
- Filters and search: Help users focus on relevant records.
- Embedding graphs: Drag the ARC Relationship Graph component onto Lightning record pages to display contextual insights directly.

Benefits Overview

- Understand data dependencies across rebate transactions and member payouts.
- Trace individual transactions to aggregate calculations and total payouts.
- Identify bottlenecks or misalignments in rebate processing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note To maintain clarity and usability of the graphs, limit unnecessary nodes and review configurations regularly.

- **[View Rebate Payouts Using ARC Graphs](https://help.salesforce.com/s/articleView?id=xcloud.view_rebate_payout_arc_graphs.htm&release=264.0.0&type=5)**  
    Track rebate relationships by viewing or creating Actionable Relationship Center (ARC) graphs. View connections between transaction journals and member payouts, and add graphs to record pages for clear insights into data dependencies.