---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2587c04127b0d16c8d9424f204a78bf647d039196f023bbe02f59f6bda9c4b20
title: Configure Flexible Hierarchy Rules with Fewer Filter Errors and Matching Graph View Icons
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fsc_hierarchy_rule_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fsc_hierarchy_rule_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ea8b18d8c915e067004d059a7903ca360b395eb96b33d7dcf1d35838f09b086
description: Select picklist filter values from a dropdown and use validation messages to correct invalid filter logic. When you create a hierarchy, the root record selector shows the display fields that you configured for Graph view. The graph view uses the same icon for each object as its Lightning record page.
products:
  - Cross Cloud
release: "264"
---
# Configure Flexible Hierarchy Rules with Fewer Filter Errors and Matching Graph View Icons

Select picklist filter values from a dropdown and use validation messages to correct invalid filter logic. When you create a hierarchy, the root record selector shows the display fields that you configured for Graph view. The graph view uses the same icon for each object as its Lightning record page.

**Where:** This change applies to Lightning Experience in Unlimited and Agentforce editions with Financial Services Cloud.

**Why:** These enhancements, you can:

- Understand how rules determine which records appear in a hierarchy, each node's role, and its relationship to its parent. Tooltips describe the Role and Relationship inputs.
- Review rules in context. For many-to-many relationships, the rules configuration shows read-only junction object properties. Configuration tabs use the full available width on wider screens.
- Retain your selections when switching configuration tabs and identify the junction object used in many-to-many rules.
- Identify and select the correct root record when you create a rule-based hierarchy. A tooltip for Is Active explains that hierarchies activate when you create them.

**How:** As a hierarchy admin, open a hierarchy type in Flexible Hierarchy Setup, and then open the **Hierarchy Rules** tab to configure rules. As a hierarchy manager, click **New** in the Flexible Hierarchies app, and then select **Create With Rules**.