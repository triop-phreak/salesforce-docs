---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a4524edbed02d09a5a1f093346e3a4840855586840de3347c4f6aed9fa42ef6
title: Feed Post and Comments Editing Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_feed_post_editing.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_feed_post_editing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0efb1959e5c7742a5e3f2c8b5d96979ed2e3a44a810b83f36960c49657f87fe0
description: With feed post editing, users can edit their own feed posts. Record owners can also edit any post on records they own, no matter who created the post.
products:
  - Experiences
release: "264"
---
# Feed Post and Comments Editing Overview

With feed post editing, users can edit their own feed posts. Record owners can also edit any post on records they own, no matter who created the post.

A Chatter Settings option and user permissions control the availability of the feed post editing feature.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note In addition to permissions, sharing rules can affect user access to feed post editing, including who can delete a post.

The Allow users to edit posts and comments option in Chatter Settings enables or disables the Edit Feed Post feature for your organization. This option is enabled by default in existing organizations before Summer ’26 and in new orgs when you enable Chatter. All users who are assigned a standard profile can edit their own posts and comments immediately, except for Chatter Free, Chatter External, and Customer Portal users. For users who are assigned custom profiles, admins must specifically enable the permissions in the users’ custom profiles or permission sets.

The “Edit My Own Posts” permission lets users edit their own posts. In orgs where Chatter is enabled, this permission is automatically enabled on standard profiles, except Chatter External, Chatter Free, and Customer Portal User profiles. To allow Chatter External, Chatter Free, or Custom Portal users to edit their own posts, clone the profiles. Enable the “Edit My Own Posts” permission in the cloned profiles. Then assign the cloned profiles to the users.

The “Edit Posts on Records I Own” permission lets users edit all posts and comments on the records they own—both their own and other users’. For example, a group owner or manager can edit all posts on the group’s feed. A manager for a particular record type can edit all posts on the record. This permission is available on standard and custom profiles, but it’s disabled by default.

The “Can Approve Feed Post and Comment” permission is a powerful option to consider when assigning editorial capability. Users with this permission can edit and delete the posts and comments of any person in the Chatter feeds that they have access to. Consider whether it’s useful to have a few users with this capability. But also consider that assigning this permission places whoever has it in a position of trust. Be thoughtful about whom you assign it to.

This table summarizes the permissions and their default settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:22.787610619469024%">
        <col style="width:22.123893805309734%">
        <col style="width:31.415929203539818%">
        <col style="width:23.672566371681413%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44973e63">User Permission</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44973e66">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44973e69">Available in </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44973e72">Default Setting</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permission" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d44973e63 ">Edit My Own Posts</td>

          <td data-label="Description" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d44973e66 ">Allows users to edit their own posts</td>

          <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d44973e69 ">
            <p>Standard profiles, except</p>
            <ul>
              <li>Chatter External User</li>
              <li>Chatter Free User</li>
              <li>High Volume Customer Portal User</li>
              <li>Partner Community User Profile</li>
            </ul>
          </td>

          <td data-label="Default Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d44973e72 ">Disabled in all new orgs after Summer ’26. Enabled in all orgs before Summer ’26. </td>

        </tr>
        <tr class="">
          <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d44973e69 ">Custom profiles</td>

          <td data-label="Default Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d44973e72 ">Disabled in all new and existing organizations</td>

        </tr>
        <tr class="">
          <td data-label="User Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d44973e63 ">Edit Posts on Records I Own</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d44973e66 ">Allows record owners to modify their own posts and posts other users made on groups and
            record detail pages.</td>

          <td data-label="Available in" class="slds-cell-wrap" style="vertical-align:top;" headers="d44973e69 ">Custom profiles</td>

          <td data-label="Default Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d44973e72 ">Disabled in all new and existing organizations. However, Chatter moderators, Experience
            Cloud site moderators, and users with “Modify All Data” permission can always edit all posts
            and comments.</td>

        </tr>
      </tbody>
    </table>

For users who have the required permissions, the Edit option is available from the menu on posts, comments, questions, and answers. It opens a separate Edit window, where users can modify the text.

![Edit post](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/chatter_edit_posts.png)

After users save their edited version of the post, it shows an Edited timestamp to indicate that the original post was modified.

![Edited post](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/chatter_edited_post.png)

If users edit a post or comment and mention new people or groups, those people and groups receive email notifications. But the people and groups who were mentioned in the original post or comment don’t receive a new email notification. Email notifications for edited posts or comments show the Edited timestamp.

For Experience Cloud site users, feed post editing is available only if the site was created using either Salesforce Tabs + Visualforce or the Customer Service template.

The Edit option isn’t available on system-generated posts like feed tracked record updates.

- **[Enable Edit Feed Post in User Profiles or Permission Sets](https://help.salesforce.com/s/articleView?id=experience.collab_admin_feed_edit_custom_profiles.htm&release=264.0.0&type=5)**  
    By default, feed post editing is disabled on all custom profiles. To make the feature available to your users, you can either modify your user profiles or assign the permissions to users via a permission set.
- **[Disable Edit Feed Post for All Users](https://help.salesforce.com/s/articleView?id=experience.collab_admin_feeds_edit_posts_disable.htm&release=264.0.0&type=5)**  
    You can disable feed post in Chatter settings.