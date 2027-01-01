---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2f7982daab509bc44c1ab06f9276be2681447187f8702555f1c2be18803fc38
title: Add Topics to Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_topics_files.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_topics_files.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 040743c2b8795475c333c1d6c5293b73ff6229eaad3841b4a0664c70f906ab1b
description: Topics make it possible to search for all the items that touch on a given topic. Topics added to Chatter posts are also added to any files in the post or its comments. When you search for those topics, the files are included in the results.
products:
  - Experiences
release: "264"
---
# Add Topics to Files

Topics make it possible to search for all the items that touch on a given topic. Topics added to Chatter posts are also added to any files in the post or its comments. When you search for those topics, the files are included in the results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35910e34">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35910e34 ">To add topics to files</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35910e34 ">
            <p>Viewer access to the file </p>
            <p>AND</p>
            <p>Assign Topics (to add existing
              topics)</p>
            <p style="margin-bottom:0;">OR</p>
            <p style="margin-bottom:0;">Create Topics (to add new topics)</p>
          </td>

        </tr>
      </tbody>
    </table>

To add topics to files posted in Chatter feeds, [add topics to the post](https://help.salesforce.com/s/articleView?id=experience.collab_topics_add.htm&release=264.0.0&type=5 "Add topics to Chatter posts and comments to make it possible to search for all the items that touch on that topic. You can add topics to any posts at any time directly in the feed.") where the file is attached. You can add regular topics or [hashtag topics](https://help.salesforce.com/s/articleView?id=experience.collab_add_topic.htm&release=264.0.0&type=5 "To organize Chatter posts and comments and make them easy to find, add topics."). The topics are automatically added to any files that are attached to the post or its comments.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_example.png)

Example ![Post with file and Topics (Salesforce Classic)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/topics_on_files_feed_post.png)

Since Kimmy added the topics Sales Training, Western Region, and Feedback Request to a post, these topics are also added to the attached file. Now, coworkers can click on a topic to find other posts, files, and records associated with that topic.

In Lightning Experience, go to the **Related** tab to see all records with a topic. Click **View All** for the entire list, and sort by Object Type to see all the files with the topic.

In Salesforce Classic, go to the **Records** tab and choose **Files**. Otherwise, use the **Feed** tab to see all posts and files for the topic.