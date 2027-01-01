---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 868c526e45d45ea37c5cda57fca5b9f775966d8198c62229ce247d599007674c
title: Chatter Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_group_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_group_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1794934316876ff9248188c36a96c95682c420758f9db4c01206a8599025eb3
description: If you're working on a team, you can create a group for your team to share mission-related files and information. Share information through the group feed.
products:
  - Experiences
release: "264"
---
# Chatter Groups

If you're working on a team, you can create a group for your team to share mission-related files and information. Share information through the group feed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

You can join up to 300 groups, and your company can have a total of 30,000 groups. Chatter groups can be public, private, unlisted, and archived.

- Public: Anyone can see and add posts, comments, and files. Anyone can join a public group.
- Private: Only group members can see and add posts, comments, and files. All Experience Cloud site users can see the group picture, name, description, and members. If you want complete privacy, make the group Unlisted. People must ask the group's [owner or managers](https://help.salesforce.com/s/articleView?id=experience.collab_group_roles_overview.htm&release=264.0.0&type=5 "The actions that you can perform in a Chatter group depend on whether you’re a member, owner, or manager of the group.") to join the group. Users with the “Modify All Data” and “View All Data” permission can see group posts, updates, and files across the organization. Users with the “Manage All Data” permission can also join private groups directly and change group settings.
- Unlisted: Only group members and users with the “Manage Unlisted Groups” permission can see and add posts, comments, and files. People can’t ask to join the group. The group’s owner or managers must invite the group members. Unlisted groups offer [more privacy](https://help.salesforce.com/s/articleView?id=experience.collab_unlisted_groups_overview.htm&release=264.0.0&type=5 "Unlisted Chatter groups offer more privacy compared to private Chatter groups. Only group members and users with the Manage Unlisted Groups permission can access unlisted groups in list views, feeds, and search results.") and nonmembers can’t see or access unlisted groups in list views, feeds, or search results.
- Groups with Customers: Private and unlisted groups can allow customers. You can identify groups with customers in Salesforce Classic by the orange upper left corner of the group photo. You can identify groups with customers in Lightning Experience by a caption in the group header.
    
    ![Access caption on a group header](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/private_with_customers.png)
- Archived: Some groups can be archived. When a group is archived, people can no longer create posts but previous posts are retained for reference.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note In Lightning Experience, group feeds are live. Posts appear the moment they’re published so they don’t require a page refresh to update. Live group feeds are new in Lightning Experience, so they have lots of potential for enhancement and a few known issues.

- Content posted to the group is live, but mentions aren’t. If you post to group A, the post is live. If you mention group A in another feed, group A requires a page refresh to show that mention.
- When a group has a new post, you receive notifications only in Lightning Experience.
- When people add comments to a post that you’re engaged in, you’re notified only in Lightning Experience. And you’re notified only when you’re actively entering comments or you’ve clicked in the comments box.
- The number of participants supported in a live feed depends on your orgʼs subscription limits. If you're not getting a live group feed or live comments, refresh the page or click in a comments field. If the feed still isn't live, your org has likely hit its limit. You can still get updates the old-fashioned way by refreshing the page.
- If you’re in a group feed that doesn’t seem live anymore, it’s a known issue that we’re working on (Safe Harbor).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note In Salesforce Classic, you can use the Collaboration Group Engagement report to monitor your group’s activity, such as members, posts, comments, and likes. If you use the report, you must add a group ID to see the number of post comments and likes. If you leave the Group ID field blank, the report doesn’t calculate those fields. The Group ID field is not available in Lightning Experience.

#### See Also

- [What Your Chatter Group Role Lets You Do](https://help.salesforce.com/s/articleView?id=experience.collab_group_roles_overview.htm&release=264.0.0&type=5 "The actions that you can perform in a Chatter group depend on whether you’re a member, owner, or manager of the group.")
- [Chatter Customers in Private Groups](https://help.salesforce.com/s/articleView?id=experience.collab_external_overview.htm&release=264.0.0&type=5 "Chatter customers are people outside your company's email domains. Customers can see only the groups they're invited to. They can interact only with members of those groups. Customers can’t see any Salesforce information.")
- [Live Chatter Feeds](https://help.salesforce.com/s/articleView?id=experience.collab_group_live_feed.htm&release=264.0.0&type=5 "When you’re in a group in Lightning Experience, the Chatter feed is live. Live feeds offer posts and comments right as they’re posted, without requiring a page refresh.")