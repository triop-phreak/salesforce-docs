---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 912262f61508af20cde3bf66faa80edfe988a4df1a948caade60526375d18cff
title: Prepare Life Sciences Cloud for a Field Rep’s First Visit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_lsc_customer_engagement_prepare_first_visit.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_customer_engagement_prepare_first_visit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b1ed013c0ccc06334f0cdc872c346614208b28d3c06484f2284b245947fc929
description: Use an AI coding agent to take a package-ready Life Sciences Cloud org from initial configuration to a field rep's first visit. The headless workflow configures territories and users, deploys the required metadata, creates minimal test data, and regenerates the mobile metadata cache for synchronization. Field reps get a working Visit foundation on the web, with data prepared for synchronization to an enrolled iPad.
products:
  - Cross Cloud
release: "264"
---
# Prepare Life Sciences Cloud for a Field Rep’s First Visit

Use an AI coding agent to take a package-ready Life Sciences Cloud org from initial configuration to a field rep's first visit. The headless workflow configures territories and users, deploys the required metadata, creates minimal test data, and regenerates the mobile metadata cache for synchronization. Field reps get a working Visit foundation on the web, with data prepared for synchronization to an enrolled iPad.

**Where:** This feature is available in Lightning Experience in Enterprise and Unlimited editions with the Life Sciences Cloud license and the Life Sciences Cloud for Customer Engagement add-on license, and where the Life Sciences Cloud for Customer Engagement managed package is installed.

**Who:** This feature is available to users with the Health Cloud Starter permission set and the Life Sciences Commercial Admin permission set.

**Why:** Setting up a Life Sciences Cloud org for the first field visit involves connected configuration across territories, users, permissions, page layouts, visit data, and mobile synchronization. The guided workflow brings these elements together and validates that a rep can own a visit and complete a provider visit report with product and its related objectives and messages.

**How:** Add these skills to your AI coding agent in Claude Code and Agentforce Vibes, and start a conversation with your agent.

- [life-sciences-fieldsalesrep-coordinate](https://github.com/forcedotcom/sf-skills/tree/main/skills/life-sciences-fieldsalesrep-coordinate)
- [life-sciences-prerequisites-validate](https://github.com/forcedotcom/sf-skills/tree/main/skills/life-sciences-prerequisites-validate)
- [life-sciences-territory-configure](https://github.com/forcedotcom/sf-skills/tree/main/skills/life-sciences-territory-configure)

Use a provisioned org that has the Life Sciences Cloud managed package installed and its installation prerequisites enabled. Ask your AI coding agent, such as Claude Code or Agentforce Vibes, to configure the org for a field rep’s first visit. Review and approve the proposed metadata deployment, territory activation, and user configuration.

The workflow deploys the Life Sciences Cloud configuration, creates and assigns the field rep, generates minimal test data, validates the visit, and regenerates the mobile metadata cache. After synchronization, manually confirm the result in the Life Sciences Cloud app on an enrolled iPad.

#### See Also

- [_GitHub_: Salesforce Skills Library](https://github.com/forcedotcom/sf-skills)
- [_Salesforce Help_: Visit Management](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management.htm&language=en_US)