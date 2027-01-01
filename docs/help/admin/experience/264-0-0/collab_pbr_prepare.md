---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 149fd4d8bf1dd045b09df4565eb947f42f7334df1c925c1e6eef5ecec86c5d66
title: Get Ready for Profile-Based Rollout of Chatter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_pbr_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_pbr_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bd7da557dfd097b72a667b159feb8aaf74ab3cba0514dc04333922af9b206d0
description: If you’re rolling out Chatter to a subset of your users, you can manage Chatter access with custom user profiles and permission sets. There’s a little up-front work that you can do to prepare.
products:
  - Experiences
release: "264"
---
# Get Ready for Profile-Based Rollout of Chatter

If you’re rolling out Chatter to a subset of your users, you can manage Chatter access with custom user profiles and permission sets. There’s a little up-front work that you can do to prepare.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note Before you begin, disable Chatter for your org. In Setup, go to **Chatter Settings** and deselect **Enable**.

From a high-level perspective, a profile-based rollout of Chatter consists of these steps:

- Salesforce enables the Chatter profile-based rollout feature for your org.
- You determine who gets access to Chatter.
- You review and modify existing custom user profiles and permissions sets.
- Verify that in a custom user profile or permission set, the Enable Chatter permission has the desired setting.
- To permit or restrict Chatter access, assign the associated profile or permission set to users.
- You turn on Chatter for your org. Perform this step as a separate, final step. If you combine this step with another step or perform it out of order, unpredictable and undesirable results can occur.

#### See Also

- [Profile-Based Chatter Rollout Overview](https://help.salesforce.com/s/articleView?id=experience.collab_pbr.htm&release=264.0.0&type=5 "A profile-based rollout of Chatter makes Chatter available to a controlled set of users instead of all users in your organization.")
- [Control Chatter Access Through User Profiles](https://help.salesforce.com/s/articleView?id=experience.collab_pbr_profiles.htm&release=264.0.0&type=5 "Modify existing custom user profiles to allow or deny access to Chatter.")
- [Control Chatter Access Through Permission Sets](https://help.salesforce.com/s/articleView?id=experience.collab_pbr_perm_sets.htm&release=264.0.0&type=5 "Manage Chatter access by modifying existing permission sets or setting up new ones.")