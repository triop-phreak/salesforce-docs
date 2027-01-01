---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47ad804389786142717accf2c2f8515cb1b0c38a07154104262a0f8f11009ca6
title: Scope of Rule Evaluations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_scope_of_rule_evaluations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_scope_of_rule_evaluations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb6583a8e9ee1d9a14a8f74d76acda6184e33b66199ca676bfa7cb6fe95d29c8
description: Editing root items, insured items, insured item parties, or coverages can change how optional coverage rules evaluate.
products:
  - Insurance
release: "264"
---
# Scope of Rule Evaluations

Editing root items, insured items, insured item parties, or coverages can change how optional coverage rules evaluate.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

A node is a root item, insured item, or insured party item.

## Edit a Root Item, Insured Item, or Insured Party Item

The impact of an edit starts from the edited node and extends to all its lower-level nodes with at least one optional coverage defined in its product configuration. Any optional coverages that belong to lower-level nodes can reference the edited node's attributes in its rule expressions. This is a top-down traversal.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

"All coverages" means all optional coverages defined in the insured item’s, insured party item’s, or root item’s product configuration.

**Example 1**

You edit a grandchild insured item (Building 1). All coverages for Building 1 re-evaluate because the node above them (Building 1) changed.

![The coverages for Building 1 re-evaluate.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/rules_scope_example_1.png)

**Example 2**

You edit a child insured item (Location). All coverages for the location and the buildings (grandchild insured items) at the Location re-evaluate because the top-level node (Location) changed.

![The coverages for the location, Building 1 and Building 2 re-evaluate.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/rules_scope_example_2.png)

## Edit a Coverage

From the edited coverage, we can find the node it’s associated with. The impacted nodes are from this node to all its lower-level nodes with at least one optional coverage defined in its product configuration. Any optional coverages that belong to lower-level nodes can reference the edited node's attributes in its rule expressions. This is a top-down traversal.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

"All coverages" means all optional coverages defined in the insured item’s, insured party item’s, or root item’s product configuration.

**Example**

You edit the coverage on a child insured item (Location). All Location coverages and all coverages for the buildings (grandchild insured items) at the Location re-evaluate because coverage at the top-level node (Location) changed.

![Coverages for the location, Building 1, and Building 2 re-evaluate.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/rules_scope_coverages.png)