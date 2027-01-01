---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4389c892958fbd9923997328e5c9d50699f6e175b0835d7ca87cb806f450b051
title: Technical Bundles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_technical_bundles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_technical_bundles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e723b9abb574dbdb99f9f97301c66248619ea81bf0fa66d7887443dd52a033ac
description: Technical bundles organize related fulfillment line items into a hierarchy under a single root. This grouping keeps related products together so they follow consistent fulfillment actions throughout their lifecycle.
products:
  - Revenue Cloud
release: "264"
---
# Technical Bundles

Technical bundles organize related fulfillment line items into a hierarchy under a single root. This grouping keeps related products together so they follow consistent fulfillment actions throughout their lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Technical bundles use decomposition rules and order lineage to keep related products grouped during fulfillment. As shown in the diagram, the Premium AI Workspace Bundle commercial product decomposes into a technical bundle. The root, AI Workspace Technical Bundle, groups three fulfillment tasks — Compute Provisioning, Vector Storage, and Identity Provisioning — in a single Fulfillment Order.

![The Premium AI Workspace Bundle commercial product decomposes, through decomposition rules, into the technical bundle. The root is the AI Workspace Technical Bundle. It groups three tasks: Compute Provisioning, Vector Storage, and Identity Provisioning.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/dro_tech_bundles.png)

- Technical bundles are generated as a Fulfillment Order Line Item (FOLI) bundle only when every component in the bundle has a decomposition rule that qualifies during order decomposition.
- A child product is nested under a parent only if its lineage traces back to that parent. To establish this hierarchy, the system checks catalog relationships. If a child's source product decomposes into one of its possible parents, the relationship is established. If no immediate match is found, the system searches up the order hierarchy for the nearest valid ancestor to act as the parent.
- To keep the bundle structure in an Amend, Renew, and Cancel (ARC) order, every decomposition rule in the parent-child chain must qualify. If a decomposition rule for a middle node does not qualify, the bundle hierarchy splits, and the generated FOLIs do not respect the original bundle structure.
- FOLI records are consolidated when multiple products within a technical bundle share the same decomposition rule.
- Bundled FOLI records are assigned to a single fulfillment order to ensure technical dependencies remain unified for downstream systems.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Parent FOLI actions are determined by bubbling up the actions assigned to their child components:

- If a parent item has a Cancel action but at least one child remains active, the parent action is updated to Amend.
- If a parent item has a No Change action but a child is assigned a Cancel or Amend action, the parent action is updated to Amend to make sure that the parent reflects the changes to its components.