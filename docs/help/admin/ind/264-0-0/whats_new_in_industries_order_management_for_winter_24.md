---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af6a5f66293d824eca8edb0fd2ceccb7f7ebb19031e92c9374846fa7c1e8c54a
title: What's New in Industries Order Management for Winter '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/whats_new_in_industries_order_management_for_winter_24.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.whats_new_in_industries_order_management_for_winter_24.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7fb0e516ec57da07dd33726c32fd37f45ed529b016a0ce6e4e16d78aa34eb53
description: This section provides a summary about the new features and enhancements for Industries Order Management. This section provides a summary about the new features and enhancements for Industries Order Management. Check back frequently as this page is updated on a regular basis, in between releases.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# What's New in Industries Order Management for Winter '24

This section provides a summary about the new features and enhancements for Industries Order Management. This section provides a summary about the new features and enhancements for Industries Order Management. Check back frequently as this page is updated on a regular basis, in between releases.

For details about earlier releases of [Industries Order Management, see the Industries Communications, Media and Energy Release Summary](https://help.salesforce.com/s/articleview?id=ind.comms_industries_communications__media_and_energy_release_summary.htm). Note: That link takes you away from the Order Management documentation.

## Allow Orchestration Dependencies to Work Across Orders

Sometimes it makes sense to split a large order into smaller ones (to avoid governor limits, for example, or to track requests individually). Doing so sometimes means that tasks that depend on each other end up in different orders. Industries Order Management can handle those dependencies across orders, which allows you to configure your orchestration so that tasks that depend on others will wait for them, even if they're in different orders.

**Who**: Fulfillment Designers who configure orchestration tasks and plans.

**How**: Allow the **CrossOrderDependencyAllowed** custom setting, set up dependencies with the **Related Order** scope, then, during runtime, make sure that one order is the parent of any related orders.