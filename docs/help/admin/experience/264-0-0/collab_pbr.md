---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: affbc97b8c095d93a2da6c9ad7babadf6d6efa918c16fe31b97070c8b72316a2
title: Profile-Based Chatter Rollout Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_pbr.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_pbr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 910241e2e9994b58bc0865b1ec4b4b019ea9e608b7e1a69fa62dc4e2c0227d0b
description: A profile-based rollout of Chatter makes Chatter available to a controlled set of users instead of all users in your organization.
products:
  - Experiences
release: "264"
---
# Profile-Based Chatter Rollout Overview

A profile-based rollout of Chatter makes Chatter available to a controlled set of users instead of all users in your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

With a profile-based rollout, only users who have the required user profile or permission set have access to Chatter. A profile-based rollout is useful for larger companies and companies or government agencies with regulatory constraints. It empowers admins to plan a controlled deployment in such orgs on a department-by-department basis.

Ask Salesforce about enabling a profile-based Chatter rollout. Chatter is secure and works in accordance with the security and permission settings in your Salesforce org.

After profile-based rollout is enabled for your org, you can enable Chatter for the users with the required user profile or permission sets. Users without the right profile or permission set don’t have access to Chatter.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_example.png)

Example Let’s say you assign a profile or permission set that excludes Chatter access to a subset of users. These users still have access to Salesforce objects, but they don’t see the record feed and they can’t post or comment.

- **[Get Ready for Profile-Based Rollout of Chatter](https://help.salesforce.com/s/articleView?id=experience.collab_pbr_prepare.htm&release=264.0.0&type=5)**  
    If you’re rolling out Chatter to a subset of your users, you can manage Chatter access with custom user profiles and permission sets. There’s a little up-front work that you can do to prepare.
- **[Control Chatter Access Through User Profiles](https://help.salesforce.com/s/articleView?id=experience.collab_pbr_profiles.htm&release=264.0.0&type=5)**  
    Modify existing custom user profiles to allow or deny access to Chatter.
- **[Control Chatter Access Through Permission Sets](https://help.salesforce.com/s/articleView?id=experience.collab_pbr_perm_sets.htm&release=264.0.0&type=5)**  
    Manage Chatter access by modifying existing permission sets or setting up new ones.
- **[Profile-Based Rollout Considerations](https://help.salesforce.com/s/articleView?id=experience.collab_pbr_limitations.htm&release=264.0.0&type=5)**  
    In organizations that use Chatter profile-based rollout, limitations apply. There are limits with user profiles, permissions sets, and the interaction between users with and without Chatter access.