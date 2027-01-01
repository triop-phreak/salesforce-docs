---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f71269070a1a0841afdce72e1f9bcf78ea3c1780f1282ff039c420a9b8da7e58
title: Tailor Pricing Rules for Multiple Industry Clouds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_pricing_tailor_pricing_rules_for_multiple_industry_clouds.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pricing_tailor_pricing_rules_for_multiple_industry_clouds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7df15fd08ac21bebefaba3f14eeff2586c4f5aaadb2f739bb5da62560cd9c98
description: Segment pricing recipes and pricing procedures by industry clouds using the Subtype field. Each cloud now gets its own default recipe and decision tables, instead of sharing one recipe that forced teams to coordinate unrelated pricing rules. Element lookups in a procedure now show only the decision tables from that subtype's default recipe, so pricing teams manage their metadata independently.
products:
  - Cross Cloud
release: "264"
---
# Tailor Pricing Rules for Multiple Industry Clouds

Segment pricing recipes and pricing procedures by industry clouds using the Subtype field. Each cloud now gets its own default recipe and decision tables, instead of sharing one recipe that forced teams to coordinate unrelated pricing rules. Element lookups in a procedure now show only the decision tables from that subtype's default recipe, so pricing teams manage their metadata independently.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** From the App Launcher, find and select **Pricing Procedures** or **Pricing Recipes**. Create a procedure or recipe by selecting a subtype from the Pricing Usage Sub Typedropdown field.

#### See Also

- [_Salesforce Help_: Create a Pricing Recipe](https://help.salesforce.com/s/articleView?id=ind.pricing_create_new_pricing_recipe.htm&language=en_US)