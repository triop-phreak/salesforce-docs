---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96ea6a1fc80b8094d28ada08cf97289b07d91049abe8f275d4a9166be9659195
title: Find Case Experts Instantly with Agentforce Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cases_find_case_experts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cases_find_case_experts.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b98e91b61bca22826128104778c0ce6a95995ace36791f690031a4d10a2315af
description: Your service reps can now identify the best available experts for complex cases using a specialized Agentforce Action. Find Case Expert analyzes case context, historical resolution patterns, and real-time availability to suggest three to five ranked professionals with specific reasoning. These recommendations help your reps resolve issues faster by facilitating immediate collaboration through Slack or seamless case reassignment.
products:
  - Cross Cloud
release: "262"
---
# Find Case Experts Instantly with Agentforce Actions

Your service reps can now identify the best available experts for complex cases using a specialized Agentforce Action. Find Case Expert analyzes case context, historical resolution patterns, and real-time availability to suggest three to five ranked professionals with specific reasoning. These recommendations help your reps resolve issues faster by facilitating immediate collaboration through Slack or seamless case reassignment.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Why:** Service reps often face specialized issues that lead to incorrect routing and delayed resolutions. Find Case Expert uses natural language processing to extract keywords from case subjects and descriptions, comparing them against expert profiles and performance metrics. By tracking historical outcomes, the feature ensures that experts with the highest success rates for specific issues are prioritized.

**How:** Configure the Find Case Expert Agentforce Action to enable the matching engine and ranking algorithm. Once active, your reps can invoke the action directly from a case to view recommended experts and choose to message them using Slack, add them to a case team, or reassign the record.