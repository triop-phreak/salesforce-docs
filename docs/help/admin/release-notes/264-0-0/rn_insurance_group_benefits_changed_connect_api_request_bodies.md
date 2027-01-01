---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 515ec78c2b18be6161edccfb74051c5c041626dd2ff09a05157fac9a91905a16
title: Changed Connect REST API Request Bodies in Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_group_benefits_changed_connect_api_request_bodies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_group_benefits_changed_connect_api_request_bodies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f9e801b1b22fce4be2630ec5ab793499f6f36f195b7c1d406f0339f87253100
description: Use these new values to make off-contract changes to group census member plans.
products:
  - Cross Cloud
release: "264"
---
# Changed Connect REST API Request Bodies in Group Benefits

Use these new values to make off-contract changes to group census member plans.

Group Census Member Plan Input

This request body has these new properties.

- `attributes`—List of attribute-level changes that you want to make for the specific off-contract plan or coverage.
- `productCode`—Product code of the `Product2` record for the off-contract coverage overrides. Use this parameter to add a coverage that doesn’t exist in the member’s assigned contract group plan.
- `rootProductCode`—Product code of the root product to which the off-contract coverage (defined by `productCode`) belongs.

Insurance Update Member Plan Input

This request body has this new property.

- `upsertedPlans`—List of existing member plans to update or add if the specified plans don't exist.

Insurance Group Plan Input

This request body has these new property.

- `attributes`—List of attributes for the plan or coverage. These values override plan-level default attribute values before they are sent to the [Salesforce CPQ](https://www.salesforce.com/in/sales/cpq/what-is-cpq/) configurator for rule evaluation.
- `productCode`—Insurance product code that's used for coverages when contract group plan ID isn't available.