---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 71227722eef4c1e6018139eefea526f6e82d2476733f46208a4bfa0500ef1803
title: Assign Pin Post Permission
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_pin_post.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_pin_post.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01fef1cbe9d9b61bfc210fd146f0c704cea7382f69ee15e8e8877a039d19b237
description: Pin your most critical information to the top of a feed. In group and topics feeds, an authorized user can pin up to three posts. A pinned post stays in place until an authorized user unpins it. After you enable post pinning through Chatter Settings, you can assign the Pin Posts in Feeds permission through a permission set or a user profile.
products:
  - Experiences
release: "264"
---
# Assign Pin Post Permission

Pin your most critical information to the top of a feed. In group and topics feeds, an authorized user can pin up to three posts. A pinned post stays in place until an authorized user unpins it. After you enable post pinning through Chatter Settings, you can assign the Pin Posts in Feeds permission through a permission set or a user profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58404e77">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58404e77 ">To assign post pinning permission to a user:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58404e77 ">Enable Chatter</td>

          </tr>
        </tbody>
      </table>

When all permissions are in place, the **Pin** option appears on a feed item’s overflow menu in group and topics feeds. The **Pin** option isn’t available in the feed item’s detail view.

Start by enabling post pinning for your org. Go to **Setup** | **Chatter Settings**, and select **Allow post pinning**.

After post pinning is enabled, admins, group owners, and group managers can pin posts. Admins can also assign the Pin Posts in Feeds permission to users through user profiles or permission sets.

![A pinned post](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/networks_chatter_pin_post.png)

When you pin a post, it appears twice in the feed: where it was posted and in its pinned position at the top of the feed. You can pin only the posts that were added directly to the feed. You can’t pin posts that were added through an @mention.

Pinned posts are similar to announcements, with these differences.

- Announcements are available only to group feeds. Post pinning is available to group and topics feeds.
- Announcements follow a linear timeline: you post it and you let it expire. Pinned posts are more flexible: you can pin posts from the past or the present.
- An announcement expires on a set date. A pinned post stays pinned until an authorized user unpins it.
- Only group owners and managers and users with the Modify All Data permission can post and delete group announcements. Admins can choose who is authorized to pin posts.
- You can post only one announcement per group feed. Authorized users can pin up to three posts to the top of a feed.
- You can add style to a pinned post with the rich text editor.

#### See Also

- [Pin Posts in an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_chatter_pin_post.htm&type=5&language=en_US)