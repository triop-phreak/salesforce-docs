---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 478b053565067bfaccec70688bb91983dae7888176944467ff5d07d3e375e03a
title: Review AI-Suggested Contribution Tiers for Swarm Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_review_ai_suggested_contribution_tiers_for_swarm_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_review_ai_suggested_contribution_tiers_for_swarm_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b1ee6abf03f0e67b87e8e0112a81eb4d8fb0d1892071f97ade342b628cac1b2
description: When an agentic swarm closes, Contribution Analysis automatically evaluates member activity to suggest a contribution tier and rationale for each participant. To ensure swarm members receive accurate recognition and targeted coaching based on their real impact in resolving cases, support managers can confirm or refine these AI suggestions. For instance, Contribution Analysis suggests an Observer tier for a participant who only follows along during a case swarm. During the next coaching session, the manager uses this insight to guide the team member on how to take a more active role in resolving cases, such as sharing technical hypotheses or proposing fixes.
products:
  - Service Cloud
release: "264"
---
# Review AI-Suggested Contribution Tiers for Swarm Members

When an agentic swarm closes, Contribution Analysis automatically evaluates member activity to suggest a contribution tier and rationale for each participant. To ensure swarm members receive accurate recognition and targeted coaching based on their real impact in resolving cases, support managers can confirm or refine these AI suggestions. For instance, Contribution Analysis suggests an Observer tier for a participant who only follows along during a case swarm. During the next coaching session, the manager uses this insight to guide the team member on how to take a more active role in resolving cases, such as sharing technical hypotheses or proposing fixes.

### Required Editions

 
| Available in | Editions |
| --- | --- |
| Lightning Experience | Enterprise, Performance, Unlimited, and Developer editions with Agentic Swarming and Einstein generative AI |

To set the Confirmed Tier and associated Reviewer Note fields on a swarm member, reviewers must have Edit access to these Swarm Member fields. See [User Access on the Swarm Member Contribution Fields](https://help.salesforce.com/s/articleView?id=service.service_user_access_on_the_swarm_member_contribution_fields.htm&release=264.0.0&type=5 "When you turn on Contribution Analysis, the contribution fields are added to the Swarm Member object, but aren't visible yet. To make them visible to users, set up field-level security using permission sets.").

1. Open a closed swarm, and go to its Swarm Members related list.
2. Open a swarm member, and review the AI-Selected Tier and AI Rationale contribution fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note Contribution Analysis runs in the background after a swarm closes. The suggested tiers can take a few minutes to appear on the swarm members. If you don't see the contribution fields, ask your Salesforce admin for access.
3. Review the tier in the AI Suggested Tier field.
    - If you agree with the suggestion, choose the same tier in the Confirmed Tier field.
    - If you choose a different confirmed tier, in the Reviewer Note field, explain why the confirmed tier doesn't match the AI-selected tier. You can't save until you do.
4. Save the record.

Salesforce fills in the Confirmed By and Confirmed Date Time fields. If you change Confirmed Tier later, Salesforce updates Confirmed By and Confirmed Date Time to show who made the change and when.

![Swarm member contribution fields, including the AI suggested tier and reviewer note.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/service_review_ai_suggested_contribution_tiers_for_swarm_members.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip To review many members at once, create a Swarm Member list view that shows AI-Selected Tier, AI Rationale, and Confirmed Tier. Then filter members with an empty Confirmed Tier field value.

#### See Also

- [_Salesforce Help_: Swarm Member Contribution Analysis](https://help.salesforce.com/s/articleView?id=service.service_swarm_member_contribution_analysis.htm&release=264.0.0&type=5 "When an agentic swarm in Slack closes via the Close Swarm quick action, Swarm Member Contribution Analysis uses Einstein generative AI to read the swarm's Slack conversation. Contribution Analysis then suggests a contribution tier for each swarm member and the rationale for that suggestion. To keep a human in the loop, a reviewer, like a support manager, confirms or changes the tier. Support managers can use the suggested tiers and rationale to recognize and coach the swarm members who resolve cases, without reading every swarm thread.")