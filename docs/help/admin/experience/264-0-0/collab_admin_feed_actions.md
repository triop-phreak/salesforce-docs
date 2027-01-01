---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20b85806549e25769da0038feb56a612430eac4bae8c159e945b0e7e8fb6a00f
title: Enable Create New Tasks on Posts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_feed_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_feed_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 223ca2c37f527ad767250da3d27d481aeee973783ede53e07e807b914facb263
description: Enhance the feed with an action that lets users create tasks directly from a post.
products:
  - Experiences
release: "264"
---
# Enable Create New Tasks on Posts

Enhance the feed with an action that lets users create tasks directly from a post.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25286e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25286e84 ">To customize Chatter feed item layouts</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25286e84 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

[Actions in the Publisher](https://help.salesforce.com/s/articleView?id=platform.enabling_actions.htm&language=en_US) and feed tracking for the Task object must be enabled.

1. From Setup, enter Feed Item in the Quick Find box, then select **Feed Item Layouts**.
2. Click **Edit** next to Feed Item Layout.
3. In the Feed Item Layout, click **Quick Actions**.
4. For Salesforce Classic, select the **Create New Task** action and drag it to the Actions in the Publisher section.
    
    ![Add action to post](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/chatter_admin_post_actions.png)
    
    For Lightning Experience, drag **Create New Task** to the Salesforce Mobile and Lightning Experience Actions section.
    
    If you don’t see the Create New Task action, verify that the Actions in the Publisher feature is enabled under Chatter Settings in Setup.
5. Save your changes.

The Create New Task action displays on a post’s menu. When a user creates a task from a post, the task shows up in the My Task list on the user’s Home page. The Create New Task action on posts

- Is available on user-entered posts, but not on system-generated posts like tracked feed updates.
- Generates an update that appears in the user’s feed.
- Can be partly customized. You can’t change the fields, but you can change the layout of the fields. The fields available on the Create New Task Layout are
    - Subject
    - Due Date
    - Assigned To
    - Name
    - Related To