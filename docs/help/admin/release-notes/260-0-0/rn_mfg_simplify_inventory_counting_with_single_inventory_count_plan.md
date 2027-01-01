---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbe890d9f7e117bf3db6ec0033ed5e37f60cd455bf00ee6b39610bbdad1278d0
title: Simplify Inventory Counting Across Parent and Child Locations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_mfg_simplify_inventory_counting_with_single_inventory_count_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_simplify_inventory_counting_with_single_inventory_count_plan.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e8e9347901cd9725e7ba5b7ab26b67c67aba8a63215d92674bcc10f5b06087e
description: Perform inventory counts across hierarchical structures, such as warehouses or service fleets, without creating separate plans for each room, aisle, or field service vehicle. Using the Location Hierarchy, you can easily define parent and child locations, so selecting a parent location in a plan automatically displays all its associated child locations. Inventory managers can then select child locations and bulk add or choose product items to create a single, comprehensive inventory count plan.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Simplify Inventory Counting Across Parent and Child Locations

Perform inventory counts across hierarchical structures, such as warehouses or service fleets, without creating separate plans for each room, aisle, or field service vehicle. Using the Location Hierarchy, you can easily define parent and child locations, so selecting a parent location in a plan automatically displays all its associated child locations. Inventory managers can then select child locations and bulk add or choose product items to create a single, comprehensive inventory count plan.

**Where**: This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Manufacturing enabled.

**Who**: This feature is available to users with the Inventory Count Manager and Inventory Count User permission sets.

**Why**: Previously, an Inventory Manager had to create a separate inventory count plan for every location where inventory was stored. For organizations with a high number of child locations such as a warehouse with hundreds of rooms, this was time-consuming and error-prone. This enhancement reduces administrative effort by allowing inventory managers to define a single, overarching plan at the parent location.