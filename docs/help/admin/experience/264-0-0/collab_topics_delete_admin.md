---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 606a8a0e03609f3fd73b170c4896edd5863d2a509efd17d25472730bbd330211
title: Delete Topics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_topics_delete_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_topics_delete_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b28f3185c00c5fe86d9db3291de947a4b660419ccbd71c7d4565b5e3412fa532
description: People with the right permissions can delete topics directly from topic detail pages.
products:
  - Experiences
release: "264"
---
# Delete Topics

People with the right permissions can delete topics directly from topic detail pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42651e84">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42651e84 ">To delete standard topics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42651e84 ">
              <p>Modify All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Delete Topics</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42651e84 ">To delete topics that are also used as navigational, featured, or content
              topics in a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42651e84 ">
              <p>Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

Because topic names and descriptions aren't private, administrators can delete topics for compliance reasons or to remove inappropriate content. When deleting topics, consider these points.

- Topics are permanently deleted. They aren’t sent to the Recycle Bin.
- Deleted topics are removed from search results, the topics list, all posts and records, Recently Talked About topics, Related Topics, and your users’ favorites. After the next calculation, deleted topics are removed from Trending Topics.
- Users can reintroduce a topic after it’s been deleted.

To delete a topic:

1. Navigate to the topic detail page.
2. In the upper right, click **Delete** (Lightning Experience) or ![Topic Options drop-down menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/case_feed_portal_select_widget.png) and choose **Delete** (Salesforce Classic).

In Experience Cloud sites, delete topics from **Workspaces** | **Content Management** | **Topics**. After the topics are deleted, they’re no longer assigned in your site.