---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88a36fa2810d4b83f7a6ee737251723a5b9cc6f93e48f39d5f9937a204cc0fb3
title: Goals in the Emergency Scheduling Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_goals_in_the_emergency_scheduling_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_goals_in_the_emergency_scheduling_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4cee36803c361ef4fb5c3156772c187841a94d105ff149beaf2b8b62d097a549
description: Goals are soft constraints that influence ranking. They don't eliminate candidates. The Emergency policy uses one goal, ASAP, which prefers the earliest available time slot. Among resources with equal availability, the ASAP goal uses a Least Qualified strategy with the priority field to deprioritize the most qualified resources, which preserves them for higher-complexity jobs.
products:
  - Energy and Utilities
release: "264"
---
# Goals in the Emergency Scheduling Policy

Goals are soft constraints that influence ranking. They don't eliminate candidates. The Emergency policy uses one goal, ASAP, which prefers the earliest available time slot. Among resources with equal availability, the ASAP goal uses a Least Qualified strategy with the priority field to deprioritize the most qualified resources, which preserves them for higher-complexity jobs.