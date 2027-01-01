---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90e6c365f7d9294043b1bf712cee249b31f1e4f32189dae9ea0f20a49e3fe051
title: Evaluate Eligibility Across Benefit Programs Simultaneously
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_aps_benefit_mgmt_evaluate_eligibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aps_benefit_mgmt_evaluate_eligibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec35c8b89a3638b52de92994e892006d922c1323b32754dfe359054b42b68b41
description: Determine eligibility across multiple benefit programs at the same time during application intake. The integrated application evaluates household, income, asset, and expense details in parallel, so constituents see every program they qualify for in one pass instead of applying separately. Faster determinations mean constituents wait less time for the support they need.
products:
  - Cross Cloud
release: "264"
---
# Evaluate Eligibility Across Benefit Programs Simultaneously

Determine eligibility across multiple benefit programs at the same time during application intake. The integrated application evaluates household, income, asset, and expense details in parallel, so constituents see every program they qualify for in one pass instead of applying separately. Faster determinations mean constituents wait less time for the support they need.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where Agentforce Public Sector is enabled.

**Who:** Authorized representatives who apply on a constituent's behalf need the Public Sector Authorized Representative, Authorized Representative Community, and Authorized Representative Company Community permission set licenses.

**Why:** Determining eligibility one program at a time slows benefit delivery and leaves constituents waiting. When each program uses its own form and its own rules, applicants also risk missing benefits they qualify for.

**How:** The integrated application uses the IntegratedEligibility Connect API to evaluate application data in parallel. It instantly identifies all programs an applicant qualifies for, such as the Low Income Home Energy Assistance Program (LIHEAP) and Supplemental Nutrition Assistance Program (SNAP), based on real-time household, income, asset, and expense details. The application automatically prefills any previously submitted information to save time and reduce errors.