---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53e1a7c0e1bd481ad9d595a7a15d7adfdb855df7d8a196572732c1db04817b37
title: Add Hashtag Topics to Chatter Posts and Comments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_add_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_add_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a784a5676a5c61f49b7487d95da1b036d047cad21536457b1187fc5778ec0519
description: To organize Chatter posts and comments and make them easy to find, add topics.
products:
  - Experiences
release: "264"
---
# Add Hashtag Topics to Chatter Posts and Comments

To organize Chatter posts and comments and make them easy to find, add topics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53791e84">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53791e84 ">To add existing topics to posts and comments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53791e84 ">Assign Topics</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53791e84 ">To add new topics to posts and comments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53791e84 ">Create Topics</td>

          </tr>
        </tbody>
      </table>

For example, let’s say you post that you're working on a sales presentation for your customer Universal Paper. You can add the hashtag topic **#Universal Paper** in your update. Anyone can click the topic to find more information about Universal Paper and to see which people and groups are talking about Universal Paper. Anyone can search for Universal Paper, and the topic appears in the search results. Click the topic to see all the places that you have access to where the topic is assigned.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note When you add topics to posts that contain files, the topics are also added to those files.

1. When writing an update, type # followed by any text. As you type, pick a topic from the list of suggestions or press ENTER to add a topic. Topics can be up to three words.
    
    Commas ( , ) and closing square brackets ( \] ) automatically end a topic. Other punctuation, symbols, and separators are supported in topic names.
    
    Users need the Assign Topic permission to assign topics to posts or comments. If a user adds a topic without the proper permission, the system adds a clickable topic link, but the topic isn't assigned to the post. The link navigates to the topic detail page for that topic, but the post isn't included in the search results.
2. Click **Share**.
    
    The hashtag topic becomes a link to the topic detail page. The topic (without the hashtag) is also automatically added to the top-level post in the update. For example, if you include **#Universal Paper** in a comment under your coworker’s post, the topic **Universal Paper** is added to your coworker’s post.

After you post an update, the only way to remove a hashtag topic in Lightning Experience is to delete or edit the post or comment. In Salesforce Classic, you can remove the topic from the top-level post.

#### See Also

- [Add Topics to Chatter Posts](https://help.salesforce.com/s/articleView?id=experience.collab_topics_add.htm&release=264.0.0&type=5 "Add topics to Chatter posts and comments to make it possible to search for all the items that touch on that topic. You can add topics to any posts at any time directly in the feed.")