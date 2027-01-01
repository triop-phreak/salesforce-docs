---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 403a367e834c107ece12e00876792aafbc862930c62c3bf35ade472de7a43992
title: Track Referral Progress with Action Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_health_referral_management_action_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_health_referral_management_action_plan.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 718e399d3f8fa3895dad514e04324940e5ab4cd8d91e3eea84eab2f362b76351
description: Intake coordinators can now see exactly where a referral stands and what’s still left to do without parsing status fields or checking multiple records. Agentforce Health includes a built-in action plan template for referral management. Each Clinical Service Request gets an action plan that shows which tasks are complete and which still need attention. Action plans update automatically as the referral progresses through intake, eligibility verification, authorization, patient and provider outreach, and appointment scheduling, giving intake coordinators full visibility into a referral's progress and status.
products:
  - Cross Cloud
release: "262"
---
# Track Referral Progress with Action Plans

Intake coordinators can now see exactly where a referral stands and what’s still left to do without parsing status fields or checking multiple records. Agentforce Health includes a built-in action plan template for referral management. Each Clinical Service Request gets an action plan that shows which tasks are complete and which still need attention. Action plans update automatically as the referral progresses through intake, eligibility verification, authorization, patient and provider outreach, and appointment scheduling, giving intake coordinators full visibility into a referral's progress and status.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Health Cloud add-on license.

**When:** The Referral Management Action Plan feature is available starting in June 2026.

**Why:** Action plans simplify referral tracking for intake coordinators by centralizing task status in one place. The three-field system (Status, StatusReason, and Action Plan) provides clarity at every stage: Status shows where the referral is in its lifecycle, Status Reason explains blockers, and individual tasks track specific work completed or remaining. The action plan reduces administrative overhead and minimizes the risk of missing required steps.

**How:** On the Referral Management Settings page in Setup, follow the guided setup steps in the Basic Clinical Service Requests Setup section for action plans.

#### See Also

- [_Salesforce Help_: Get to Know the Referral Management Action Plan](https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_action_plan.htm&language=en_US)