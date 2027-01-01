---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec66c4d3e4ef693521cb911ff8b57722d5cb4f30b2836332f8b712d99fa6a0fe
title: Post Snapshots of Dashboard Widgets to Chatter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/dashboards_post_to_dashboard_feed.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.dashboards_post_to_dashboard_feed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51dc5699e798f6e1eb07d559dd135a5695942e87bfdc29bf9d1b579328b7410c
description: Post a snapshot of a dashboard widget to a Chatter feed to help other users follow changes in the data.
products:
  - Experiences
release: "264"
---
# Post Snapshots of Dashboard Widgets to Chatter

Post a snapshot of a dashboard widget to a Chatter feed to help other users follow changes in the data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10915e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10915e80 ">To view dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10915e80 ">Run Reports</td>

          </tr>
        </tbody>
      </table>

In Salesforce Classic, widgets are called components.

A snapshot is a static image of a dashboard widget at a specific point in time posted to a Chatter feed.

- Post a widget snapshot to its dashboard feed to share information with everyone following the dashboard. For example, post a snapshot of a regional sales chart to let your team know that sales are down in the Midwest.
- To spark comment or action from a user or group, post a widget snapshot in the user or group feed.

Each snapshot has a Viewing As label, which is the name of the running user whose dashboard widget you’re viewing.

You can also post snapshots of filtered widgets (except Visualforce or s-control widgets). When viewers click the snapshot title in the feed, they’re taken to your filtered view of the dashboard if the filters are still valid. If the filters aren’t valid, they see the unfiltered dashboard.

If you don't see feeds, ask your administrator to enable feed tracking for dashboards.

1. In Salesforce Classic: To display the menu, hover over a component. To clear the hover menu, click an empty part of the screen.
    
    In Lightning Experience: Expand a widget by clicking **![Expand widget icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/rd_button_expand.png)**, and then click **![Post to Chatter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/rd_dashboard_icon_share.png)**.
2. In Salesforce Classic: Choose where you want your snapshot to appear. To show it in a dashboard, click **Post Snapshot to Dashboard Feed**. To show it to a user or group, click **Post Snapshot to User or Group Feed**.
    
    In Lightning Experience: Compose a post. Mention people and groups, use rich text formatting, and scroll down to see past posts to the dashboard feed. In Lightning Experience, you always post to the dashboard feed.
3. Write a comment in the text box. In Salesforce Classic, click **OK**. In Lightning Experience, click **Share**. If you’re posting a filtered widget, consider mentioning in your post that the widget is filtered.

The snapshot and comment immediately post to Chatter.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note In Salesforce Classic, Snapshot images display in feeds for 4 months. After 4 months, only the comments remain.

In Lightning Experience, dashboard widget images shared on feeds behave like other images attached to a feed post, and aren’t subject to a 4-month display window.