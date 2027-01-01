---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4de2836d564b4772074587dc4d056168ab0c8b0c1dfc73795097e750ca495a79
title: Search for Chatter Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_message_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_message_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fdcb758c0880d484886482e81c2ed7a7a99809a44606d4b1ebe9153a2fd58f6
description: Use the search box above your messages to search for Chatter messages.
products:
  - Experiences
release: "264"
---
# Search for Chatter Messages

Use the search box above your messages to search for Chatter messages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To search for people and text in your Chatter messages:

1. In My Messages, enter your search terms in the search box above your messages. Keep in mind these simple search tips:
    - If you're viewing your list of conversations, search looks for matches across all conversations. If you're viewing a single conversation, search looks for matches only within that conversation.
    - Searching for a person's name (such as bob johnson) yields two types of results. You get both the conversations where Bob Johnson is named in the text and conversations where he's a participant. If you search for your own name, search results include all of your messages and conversations because you're a participant in every conversation.
    - Searching for bob jo finds both Bob Jones and Bob Johnson. We automatically search for terms starting with bob jo, as if you had entered the \* (asterisk) wildcard (bob jo\*).
    - If you search for the term customer, you see matches on that term within the text of messages. Matches don't include people who are identified as customers in a conversation's participant list.
2. Click **Search**.
3. Once you see the search results, you can:
    
    - Refine your search by entering more search terms or using wildcards or operators.
    - If you initially searched across all conversations, click a message to view the full conversation.
    
    Let’s say there are matches on names in the participant list, and the conversation involves lots of people. The match might not be visible because the participant list doesn't show everyone's name. That is, you see the conversation included as a match but the highlighted name match can be hidden from view.

To clear your search terms, click ![Clear search terms](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/search_clear_sprite.png). Chatter automatically clears your search when you enter a reply, send a new message, or leave My Messages.

#### See Also

- [Share Files with People in Salesforce Classic](https://help.salesforce.com/s/articleView?id=experience.collab_files_sharing_people.htm&release=264.0.0&type=5 "Share files with people privately and set Viewer or Collaborator access for each person that you share the file with.")