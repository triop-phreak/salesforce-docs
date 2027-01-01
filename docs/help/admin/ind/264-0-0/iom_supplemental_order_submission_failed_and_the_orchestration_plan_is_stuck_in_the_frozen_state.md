---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2e9a50d950b6058c544f3ff88d99a7fb48b1e528f365c888b91f3fd9df45ef2
title: Supplemental Order Submission Failed and the Orchestration Plan is Stuck in the Frozen State
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/iom_supplemental_order_submission_failed_and_the_orchestration_plan_is_stuck_in_the_frozen_state.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.iom_supplemental_order_submission_failed_and_the_orchestration_plan_is_stuck_in_the_frozen_state.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1046eace9a82f990595a23af7ecb52531e996c113d583b73eb9a1ac333372196
description: This situation can happen when one or more of the orchestration items associated with the orchestration plan is missing a definition.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Supplemental Order Submission Failed and the Orchestration Plan is Stuck in the Frozen State

This situation can happen when one or more of the orchestration items associated with the orchestration plan is missing a definition.

Make sure that every orchestration item in the plan has an existing definition. If one is missing, then recreate the definition and associate it with the plan.