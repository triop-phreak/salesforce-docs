---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5424cf9752634764a4ec0cf7f4a3a29a2b325cc6265281630760853e14297e7
title: About Posting Snapshots to User and Group Feeds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/dashboards_post_snapshots.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.dashboards_post_snapshots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c74f4e7e1c1e137ce69239b96689e796ba9d56323d36399ed0b43ac23a3f2449
description: When you post a widget snapshot to a Chatter feed, consider who you want to share the widget with.
products:
  - Experiences
release: "264"
---
# About Posting Snapshots to User and Group Feeds

When you post a widget snapshot to a Chatter feed, consider who you want to share the widget with.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong> (View Only), <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37214e78">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37214e78 ">To view dashboards:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37214e78 ">Run Reports</td>

        </tr>
      </tbody>
    </table>

In Salesforce Classic, widgets are called components.

A snapshot is a static image of a dashboard widget at a specific point in time posted to a Chatter feed. Post a widget snapshot to a user or group feed to share and get comments. For example, post a snapshot of this month's sales to your team.

Each snapshot has a Viewing As label, which is the name of the running user whose dashboard widget that you’re viewing.

You can also post snapshots of filtered widgets (except Visualforce or s-control widgets). When viewers click the snapshot title in the feed, they’re taken to your filtered view of the dashboard if the filters are still valid. If the filters aren’t valid, they see the unfiltered dashboard.

To post a dashboard widget snapshot to a user or group feed in Lightning Experience, post the snapshot to the dashboard feed and mention a user or group.

If you don't see the option to post a snapshot, contact your administrator about enabling dashboard component snapshots.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_important.png)

Important Posting a snapshot to a user or group feed makes it potentially visible to the entire organization.

- Posting to a user feed makes the snapshot public. Anyone who can view that user's profile can see it.
- Posting to a public group makes the snapshot public. Anyone who can view your profile or the group feed can see it.
- Posting to a private group shows the snapshot to all group members.

People can see it whether they have access to the dashboard. Make sure that the widget doesn't contain sensitive information.