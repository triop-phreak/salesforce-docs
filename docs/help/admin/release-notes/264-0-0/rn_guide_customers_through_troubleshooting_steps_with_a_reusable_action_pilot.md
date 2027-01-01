---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b759f48dd6e60a5a64f7a3f534276f5a7c99e0a9eded2573e0e9b2fb24012eb8
title: Guide Customers Through Troubleshooting Steps with a Reusable Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_guide_customers_through_troubleshooting_steps_with_a_reusable_action_pilot.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_guide_customers_through_troubleshooting_steps_with_a_reusable_action_pilot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69bd2c0e68ac30f205089ed38e03dfe422d4ec6b68c54db749b8375c7059df55
description: Add guided troubleshooting to proactive service scenarios without building a separate Agentforce topic and action for each one. A general-purpose troubleshooting action grounds responses in your Knowledge articles and summarized case history, then presents customers with relevant, step-by-step resolution steps. Interactive confirmations let customers move through each step at their own pace in the Agentforce Service Agent conversation.
products:
  - Cross Cloud
release: "264"
---
# Guide Customers Through Troubleshooting Steps with a Reusable Action

Add guided troubleshooting to proactive service scenarios without building a separate Agentforce topic and action for each one. A general-purpose troubleshooting action grounds responses in your Knowledge articles and summarized case history, then presents customers with relevant, step-by-step resolution steps. Interactive confirmations let customers move through each step at their own pace in the Agentforce Service Agent conversation.

**Where:** This change applies to Aura and LWR Experience Cloud sites accessed through Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**Who:** This feature is available to orgs enrolled in the guided troubleshooting pilot.

**How:** When you set up a proactive service scenario, specify a prompt that triggers the guided troubleshooting action instead of configuring a dedicated topic and action for the scenario. The action uses the Agentforce runtime to generate and confirm troubleshooting steps grounded in Knowledge and case context.