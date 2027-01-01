---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 802425a36991a2acc5b84c076adad26444c4a1d127264a98578f28bf06bf8582
title: Assign Community Cases Automatically with Standard Assignment Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cases_assign_community_cases_automatically_with_standard_assignment_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cases_assign_community_cases_automatically_with_standard_assignment_rules.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd5eb5c829e805339537264044fc1a690d045f0084d749443ce60046ed1ecd7a
description: Standard case assignment rules now run automatically and consistently for all records created through Experience Cloud sites. Eliminate the need for custom code or complex flows to route self-service cases. You can now manage all routing logic in one standard location to ensure cases reach the right agents immediately.
products:
  - Cross Cloud
release: "262"
---
# Assign Community Cases Automatically with Standard Assignment Rules

Standard case assignment rules now run automatically and consistently for all records created through Experience Cloud sites. Eliminate the need for custom code or complex flows to route self-service cases. You can now manage all routing logic in one standard location to ensure cases reach the right agents immediately.

**Where:** This change applies to Experience Cloud sites in Enterprise, Performance, Unlimited, and Developer editions

**How:** In Setup, search for Case Assignment Rules and select **Case Assignment Rules**. Select the checkbox for **Apply case assignment rules to cases created via the Community Portal**. This checkbox is visible only when you have Experience Sites enabled.This ensures that the case assignment rules execute with the same consistency for cases created on Experience Cloud sites as cases created via Email-to-Case or the standard Salesforce UI.