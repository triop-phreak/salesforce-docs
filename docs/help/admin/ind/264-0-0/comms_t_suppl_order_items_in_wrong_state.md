---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d30270e07963d2869cf6890a4846b28c727328c11162215bade63ffe7cc6dfc3
title: Supplemental Order Orchestration Failures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_suppl_order_items_in_wrong_state.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_suppl_order_items_in_wrong_state.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 294a1944ba8d745908d658c2d4dcfaf1148ecba7701ce4ca32d14e4397ac2d63
description: The supplemental order decomposed, but the orchestration plan is frozen or its items were incorrectly canceled.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Supplemental Order Orchestration Failures

The supplemental order decomposed, but the orchestration plan is frozen or its items were incorrectly canceled.

Orchestration scenarios for order items or fulfillment rule lines in a supplemental order should match those in the original order. This is required for OM to evaluate the orchestration scenario to correctly identify and implement the plan differences in the supplemental order. If scenarios differ, it may lead to the orchestration plan getting stuck in a frozen state or the orchestration items being incorrectly canceled or discarded.

.