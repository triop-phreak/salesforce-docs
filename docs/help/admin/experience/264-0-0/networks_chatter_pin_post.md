---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c6ac9bf0be9f10ccde29fba8d3448dbf76ce205a675eaa8e91666f92d866f00
title: Pin Posts in an Aura Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_chatter_pin_post.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_chatter_pin_post.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9cb1aa97b3140fbd24515884958ccc12961f6a70a1f044d62d30869073b6fe2
description: Pin a post to give more exposure to your most critical information. In your site’s group and topics feeds, an authorized user can pin up to three posts to the top of the feed. A pinned post stays in place until an authorized user unpins it. Pinning a post is only available in Aura sites.
products:
  - Experiences
release: "264"
---
# Pin Posts in an Aura Site

Pin a post to give more exposure to your most critical information. In your site’s group and topics feeds, an authorized user can pin up to three posts to the top of the feed. A pinned post stays in place until an authorized user unpins it. Pinning a post is only available in Aura sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42874e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42874e79 ">To assign post pinning permission to a user in a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42874e79 ">
              <p>Enable Chatter</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Set Up Experiences</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42874e79 ">To pin a post in a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42874e79 ">
              <p>Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Pin Posts in Feeds</p>
            </td>

          </tr>
        </tbody>
      </table>

When all permissions are in place, the **Pin** option appears on a feed item’s overflow menu in your site’s group and topics feeds. The **Pin** option doesn’t appear on a feed item’s overflow menu in the item’s detail view.

To enable post pinning for your org, go to **Setup** | **Chatter Settings**, and select **Allow post pinning**. After post pinning is enabled, admins, community managers, and group owners and managers can pin posts. Admins can also assign the Pin Posts in Feeds permission to users through user profiles and permission sets.

When you pin a post, it appears twice in the feed: where it was posted and in its pinned position at the top of the feed. You can pin only the posts that were added directly to the feed. You can’t pin posts that were added through an @mention.

Pinned posts are similar to announcements, with these differences.

- Announcements are available only to group feeds. Post pinning is available to group and topics feeds.
- Announcements follow a linear timeline: you post it, and you let it expire. Pinned posts are more flexible: you can pin posts from the past or the present.
- An announcement expires on a set date. A pinned post stays pinned until an authorized user unpins it.
- Only group owners and managers and users with the “Modify All Data” permission can post and delete group announcements. Admins can choose who is authorized to pin posts.
- You can post only one announcement per group feed. Authorized users can pin up to three posts to the top of a feed.
- You can add style to a pinned post with the rich text editor.