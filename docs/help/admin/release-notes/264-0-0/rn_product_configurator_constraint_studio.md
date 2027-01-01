---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 056ffd2a5977f1e62850863e27b7bc963ee4d7fe3ff6b9d6ab473e2d7b6d22ff
title: Simplify How You Build Product Configuration Rules with Constraint Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_product_configurator_constraint_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_constraint_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f12354060676b0269af0ba1228b0c750ba7d9c72798af7b021795664ca83323b
description: Use Constraint Studio in Product Catalog Management to set the rules and constraints that control how your sales reps configure products. Create and manage your rules directly from the products and attributes in your catalog. Your rules compile into one constraint model that the Constraint Rules Engine uses to validate each configuration.
products:
  - Cross Cloud
release: "264"
---
# Simplify How You Build Product Configuration Rules with Constraint Studio

Use Constraint Studio in Product Catalog Management to set the rules and constraints that control how your sales reps configure products. Create and manage your rules directly from the products and attributes in your catalog. Your rules compile into one constraint model that the Constraint Rules Engine uses to validate each configuration.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Management with the Revenue Cloud Growth or Revenue Cloud Advanced license. Constraint Rules Engine services aren't available in Government Cloud or in orgs within the EU Operating Zone.

**Why:** With Constraint Studio, you can:

- Build rules and constraints with guided expression builders, instead of hand-authoring logic.
- Define transaction-scope rules and constraints that validate a configuration across the whole quote or order, not just within a single bundle.
- Create global constants and variables one time and reuse them across your rules.

**How:** After you turn on Constraint Studio, define and activate your rules and constraints. To put your rules into effect, validate and publish the constraint model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Turning on Constraint Studio requires that you turn off Constraint Builder.

#### See Also

- [_Salesforce Help_: Use Constraint Studio](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio.htm&type=5&language=en_US)