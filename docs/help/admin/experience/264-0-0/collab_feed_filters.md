---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb4c3a90531b3146c6b9b418c3739e10ed86d2eba537c5449eb202825358195f
title: View a Particular Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_feed_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_feed_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a662b67bc760dcbe2a2c9b64ec2a859df1b4cbd48e4b24071c83cb72155346e2
description: Change your Chatter feed to show a subset of posts.
products:
  - Experiences
release: "264"
---
# View a Particular Feed

Change your Chatter feed to show a subset of posts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Contact Manager</strong> Editions</td></tr></tbody></table>

The landing feed on the Chatter home page is shown when a user navigates to the page, returns to it, or refreshes it. For most people, the landing feed is a form of the What I Follow. However, in Lightning Experience, if a user is following fewer than 10 things, their default feed is a form of Company Highlights. With Company Highlights as their landing feed, new users have a chance to see the most active conversations in their company. Seeing what’s most active can inspire ideas about more things to follow. When a user follows more than 10 things, the default feed changes to What I Follow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note On most feeds, filters are sticky. That is, they persist until you change them. The landing feed is the exception. For the landing feed, your filter selection doesn’t persist when you leave the Chatter tab and then return to it. But the landing feed differs from the feed that you see when you specifically choose What I Follow or Company Highlights. The actual What I Follow and Company Highlights feeds have sticky filters: For example, apply a filter like All Updates on What I Follow, then navigate away. When you return to What I Follow, the All Updates filter still applies.

Use the feed selections on the left sidebar of the Chatter home page to view a subset of posts in your feed. For example, view only posts that mention you, or posts that you bookmarked, or the top posts in your company.

- To see available feeds in the left column of the page, click the Chatter tab.
- To limit what’s shown in the feed to a subset of posts, click a feed that’s listed in the left column.
    - **What I Follow**
        
        Shows updates for everything you follow, including posts from people you follow, groups you are a member of, and files and records you're following. Users who follow a record, see those updates in their view of What I Follow, with one exception. Feed-tracked changes that users make themselves aren’t posted to What I Follow. Use the sorting and filtering options at the top of your feed to further narrow the subset of posts.
    - **To Me**
        
        Shows the posts on your profile page, including:
        
        - Posts others make on your profile page
        - Posts and comments where you have been mentioned
        - Any of your posts that have comments
    - **Bookmarked**
        
        Shows the posts that you’ve bookmarked.
    - **Muted** (Salesforce Classic)
        
        Shows all the posts that you’ve muted. You can unmute a post here.
    - **All Company** (Salesforce Classic)
        
        Shows posts and comments from your entire company, including posts and comments from:
        
        - People in your company
        - Public groups
        - Private groups you’re a member of
        - Feed tracked changes for records and fields and system-generated posts, provided someone has liked or commented on the post. You must have access to the record to see the post.
    - Company Highlights (Lightning Experience)
        
        Shows the most popular and actively discussed posts across the company, based on engagement metrics like views, likes, and comments. Determine whether posts appear on the Company Highlights Panel by updating the feed tracking settings in your salesforce org and user access permissions on the record level.
    - My Drafts (Lightning Experience)
        
        Shows posts that you’re in the process of writing but haven’t posted yet. Draft posts are saved automatically to My Drafts after seven seconds. They are removed from My Drafts when you post them.

#### See Also

- [Filter Your Files List](https://help.salesforce.com/s/articleView?id=experience.collab_files_list_filter.htm&release=264.0.0&type=5 "Use the filters on the Files page to quickly access to your files in Salesforce.")
- [Feed Sort and Filter Options for Chatter](https://help.salesforce.com/s/articleView?id=experience.collab_feed_filters_available.htm&release=264.0.0&type=5 "On any Chatter feed, the sort and filter options vary, depending on how your admin sets up Salesforce and which feed you’re viewing. Not all sort and filter options are available on all feeds.")