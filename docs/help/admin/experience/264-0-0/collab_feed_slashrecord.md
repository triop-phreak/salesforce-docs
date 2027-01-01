---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7af7b81ef11a60f70b2ce5695a7318d617a3283d5f71561b2513899efe0c050f
title: Link to a Record from a Chatter Post or Comment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_feed_slashrecord.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_feed_slashrecord.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57686f7ae026c31d4b1e23ca53f817bab649946973821e529e15b4d4631bd6dc
description: After a little administrative setup, you can link to a recently viewed record from a Chatter post or comment. In the Chatter publisher, enter a forward slash (/) and start typing the record name. You can link to any record type that’s enabled for your org, such as work records, accounts, opportunities, and cases. Link to up to 25 records in each post or comment.
products:
  - Experiences
release: "264"
---
# Link to a Record from a Chatter Post or Comment

After a little administrative setup, you can link to a recently viewed record from a Chatter post or comment. In the Chatter publisher, enter a forward slash (/) and start typing the record name. You can link to any record type that’s enabled for your org, such as work records, accounts, opportunities, and cases. Link to up to 25 records in each post or comment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

Before you can link to records from a post or comment, your Administrator must contact Salesforce Support. Ask Salesforce to enable and set up the Quill editor for composing Rich Text content in Chatter.

You can link to records from a post, comment, and a question detail, but not the question itself. You can link to up to 25 records in a post, comment, or question detail.

In a report, linking to records isn’t available on the feed that opens when you click the Collaborate button ![Collaborate button on a report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/collaborate_button.png).

1. When you want to link to a record, enter a forward slash (/).
2. Start entering the record name.
    
    ![Linking to a record in a post](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/collab_slash_records_1.png)
3. Select a record from the list.
    
    Records on the list are returned as the result of a search, and search returns only the records that you’ve looked at recently. So, if you’ve never viewed or interacted with a particular record, it doesn’t appear on the list.
4. Finish writing your post or comment, and click **Share**.
    
    The people who can access the record see the record name as a link.
    
    ![A linked record in a post](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/collab_slash_records_2.png)
    
    The people who can’t access the record see a Record Not Available message.

Salesforce supports hyperlinks and entity links, but only hyperlinks are searchable. An entity link is a user at-mention or a record slash-mention. An easy way to tell if a link is a hyperlink or entity link is to hover over the link in a post. If a hover card pops up with details about the user or record, then it’s an entity link. If there’s no hover card but instead a tooltip with the link url, then it’s a hyperlink.