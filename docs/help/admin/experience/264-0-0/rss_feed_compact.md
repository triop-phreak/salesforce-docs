---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0f83df88ba86e53fc8cb9b694c0f6a07c148229bb2d406ab063f0a1bc5448fe
title: Feed Compact
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_feed_compact.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_feed_compact.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfda4dcccacb5c467557704c06e0b5c0f9354977a85c8f8021b31fe533c46178
description: Use the Feed Compact component to add a compact, scannable version of a feed to an object. Object types that take a compact feed include a record, a topic, a group, a user profile, or an overall site discussion. Feed Compact only shows questions in a feed, and is only recommended if the only feed type used is a question. The component provides a chronological list of questions made with the Feed Publisher component.
products:
  - Experiences
release: "264"
---
# Feed Compact

Use the Feed Compact component to add a compact, scannable version of a feed to an object. Object types that take a compact feed include a record, a topic, a group, a user profile, or an overall site discussion. Feed Compact only shows questions in a feed, and is only recommended if the only feed type used is a question. The component provides a chronological list of questions made with the Feed Publisher component.

Compact feeds initially show only parent-level feed posts. Clicking a post takes you to the expanded post and all its related comments.

1. Select the **Feed Compact** component in the page you're configuring.
2. In the property editor, configure the properties for the component.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:28.000000000000004%">
              <col style="width:72%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70185e61">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70185e64">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d70185e61 ">
                  <samp class="parmname">Show Views</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d70185e64 ">Select to show the number of times an item is viewed
                  <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/view_count.png" alt="View count icon and count"></span>. A view is counted
                  when an item is liked, commented on, or its detail view is
                  opened. Clear to hide the view count.
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d70185e61 ">
                  <samp class="parmname">Show Likes</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d70185e64 ">Select to show the number of likes for each post. Clear
                  to hide the number of likes.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d70185e61 ">
                  <samp class="parmname">Show Comments</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d70185e64 ">Select to show the number of comments for each post.
                  Clear to hide the number of comments.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d70185e61 ">
                  <samp class="parmname">Compact Feed Type</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d70185e64 ">
                  <p>Select the object or context you want to associate this
                    feed with.</p>
                  <p>Discussion—Shows all questions tagged
                    with a navigational topic, for example
                    <kbd>#Q4wins</kbd>. Users don’t have to
                    follow a navigational topic to see it in the discussion.
                    And feed items that discuss the topic but don’t have the
                    tag don’t appear in the discussion, even to users who
                    follow the topic. Shared feed items appear in a
                    Discussion feed only if the question posted with the
                    shared item (the share message) includes the topic tag.
                    Even if the shared item has a tag, it doesn’t appear in
                    the feed if the tag isn’t included in the share
                    message.
                  </p>
                  <ul>
                    <li>Group or Record—Shows all questions created
                      on a record or in a group.</li>
                    <li>My Feed—Shows questions that are tagged with
                      a topic, or person or record that you follow. My
                      Feed also shows all questions related to your
                      personal site activity. You see all shared feed
                      items unless another person shared the item with a
                      group that you aren't a member of. With public
                      groups, you see the feed item that you shared
                      despite not being a member.</li>
                    <li>Topic—Shows all questions that are tagged
                      with the topic. Shared questions appear in a Topic
                      compact feed only if the message posted with the
                      shared item (the share message) includes the topic
                      tag (for example, <kbd>#Q4wins</kbd>).
                      Even if the shared item has a tag, it doesn’t appear
                      in the feed if the tag isn’t included in the share
                      message.</li>
                    <li>User Profile—Shows your personal site
                      activity in terms of questions.</li>
                    <li>Bookmarks—Shows questions that you
                      bookmarked.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d70185e61 ">
                  <samp class="parmname">Entity Id</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d70185e64 ">
                  <p>The feed item ID. Typically, this field is automatically
                    populated when the page loads. Leave this field blank if you
                    pick the Discussion or My Feed options in <samp class="parmname">Compact
                      Feed Type</samp>.</p>
                  <p style="margin-bottom:0;">When you add the Compact Feed to
                    a non-object page, such as a home page, the auto
                    populated Entity ID displays only questions asked by the
                    logged in user. If you want to display a full group or
                    record or feed, change the Entity ID to the ID of the
                    group or record you want to display.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d70185e61 ">
                  <samp class="parmname">Default Sort Order</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d70185e64 ">The default sort order on a feed. Presents site members
                  and guests with the initial experience that you intend. If
                  users change the sort order in their view, their selection
                  sticks.</td>

              </tr>
            </tbody>
          </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Users who unfollow topics, users, or records stop seeing posts regarding those topics users or records from the time they unfollow. Older posts about those topics, users, or records are still visible on the feed.

Sample Feed Compact component:

![Compact feed component with publisher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/publisher_compact_feed.png)

Feed Compact comes with a set of filters for limiting what’s shown in the feed. This table lists and describes Feed Compact filter types.

 
| Filter Name | Description |
| --- | --- |
| All Questions | Shows all questions in a compact feed. No answers are shown. Click a question or its date-and-time stamp to navigate to its detail view. The detail view includes all answers to the question. |
| Unanswered Questions | Shows all questions that aren’t answered. |
| Questions with No Best Answer | Shows all questions with answers, none of which is marked as best. |
| Questions with Best Answer | Shows all questions that have an answer that’s marked as a best answer. |

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")