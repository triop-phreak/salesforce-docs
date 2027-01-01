---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 248b6fa8b03b28bd596329e4d47bae1d6466e2f15ea78b1f5f3d1fa7cc9d8c52
title: Recognize How Each Swarm Member Helped Resolve a Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_service_swarm_member_contribution_analysis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_service_swarm_member_contribution_analysis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73dd7568e14e9b9d3e1b07227a17abca6179807cea9e068b872cefbccdb8075f
description: With AI-powered Contribution Analysis, understand each swarm member’s role in resolving cases. When an agentic swarm closes, Contribution Analysis reviews the swarm's Slack conversation and assigns each member a suggested contribution tier with a short rationale. Managers can review, confirm, or change the suggested tiers to ensure recognition and coaching reflect each person’s actual contributions.
products:
  - Cross Cloud
release: "264"
---
# Recognize How Each Swarm Member Helped Resolve a Case

With AI-powered Contribution Analysis, understand each swarm member’s role in resolving cases. When an agentic swarm closes, Contribution Analysis reviews the swarm's Slack conversation and assigns each member a suggested contribution tier with a short rationale. Managers can review, confirm, or change the suggested tiers to ensure recognition and coaching reflect each person’s actual contributions.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Agentic Swarming and Einstein generative AI.

**When:** This feature is available on a rolling basis in Salesforce orgs upgraded to Winter ’27 starting December 1, 2026.

**Who:** To see or confirm contribution tiers, users need field-level access on the Swarm Member contribution fields.

**How:** Before you can turn on Contribution Analysis, in Swarm setup, turn on Agentic Swarming and make sure that Slack is selected as the collaboration tool, and then turn on Einstein. To turn on Contribution Analysis, turn on **Get Swarm member Contribution Analysis**.

![Get Swarm member Contribution Analysis toggle in Swarming setup.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_service_swarm_member_contribution_analysis.png)

After you turn on Contribution Analysis, the contribution fields on the Swarm Member Contribution object aren't visible to any user until you set field-level security. If users don’t see the fields on the Swarm Member page, verify that the fields are added to the Swarm Member page layout.

#### See Also

- [_Salesforce Help_: Swarm Member Contribution Analysis](https://help.salesforce.com/s/articleView?id=service.service_swarm_member_contribution_analysis.htm&language=en_US)