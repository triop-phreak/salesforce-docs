---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c47d5c96e9588ac02ee154bc25d18cb73b5245c98bfd5455c5dc87817d3993b
title: Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_feed.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_feed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: febc6d1aa2f2136ec0430c04ea82222f08d55866d73f9e966f94a40d7dd6a454
description: The Feed component displays a feed of all record or group interactions, including posts, questions, system updates, and attachments.
products:
  - Experiences
release: "264"
---
# Feed

The Feed component displays a feed of all record or group interactions, including posts, questions, system updates, and attachments.

Use the Feed component to add a feed to a record, topic, group, user profile, or site discussion. The component provides a chronological, filterable list of posts made with the Feed Publisher component. Users who click a post’s timestamp are directed to an expanded view, which shows the post and all its related comments.

Comments and attachments on posts appear inline below the post for desktop and tablet users.

1. Select the **Feed** component in the page you’re configuring.
2. In the property editor, configure the properties for the component.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:28.000000000000004%">
              <col style="width:72%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72859e64">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72859e67">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e64 ">
                  <samp class="parmname">Feed Type</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e67 ">
                  <p>Select the type of feed you want to place on your page.
                    Types include:</p>
                  <ul>
                    <li><samp class="parmname">Group or Record</samp>—Group or
                      Record feed shows everything that is posted to a
                      selected group or record, like an account or
                      opportunity.</li>
                    <li><samp class="parmname">Discussion</samp>—Discussion
                      feed shows everything that is posted to Navigational
                      Topics.</li>
                    <li><samp class="parmname">My Feed</samp>—Shows feed items
                      that are tagged with a topic, or a person or record
                      that you follow. My Feed also shows all of your
                      personal site activity. You see all shared feed
                      items unless another person shared the item with a
                      group that you aren't a member of. With public
                      groups, you see the feed item that you shared
                      despite not being a member.</li>
                    <li><samp class="parmname">Topic</samp>—Topic feed shows
                      everything that is posted to a selected topic. </li>
                    <li><samp class="parmname">User Profile</samp>—User
                      Profile feed shows everything that is posted for
                      user profile feeds.</li>
                    <li><samp class="parmname">Bookmarks</samp>—Bookmarks feed
                      shows everything that is posted for a selected
                      bookmark.</li>
                  </ul>
                  <p>Search isn’t supported on the
                    <samp class="parmname">Topic</samp> feed type. If you plan to
                    make your feed searchable, select the <samp class="parmname">Group or
                      Record</samp> feed type.
                  </p>
                  <p style="margin-bottom:0;">The
                    <samp class="parmname">Group or Record</samp>,
                    <samp class="parmname">Discussion</samp>, and
                    <samp class="parmname">Topic</samp> feed types support the
                    Top Posts sort order, which sorts feed items based on
                    relevance. Relevance is represented as a numeric score,
                    and certain events, such as likes and comments, increase
                    the score of a given feed item. The feed items with the
                    highest scores within a given container, like topics or
                    groups, represent posts with a high level of
                    interest.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e64 ">
                  <samp class="parmname">Record ID</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e67 ">The feed item ID. Typically, this field is automatically
                  populated when the page loads. Leave this field blank if you
                  pick the Discussion or My Feed options in <samp class="parmname">Feed
                    Type.</samp></td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e64 ">
                  <samp class="parmname">Default Filter</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e67 ">For feed entries that you want your site members to see,
                  select the default filter. </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e64 ">
                  <samp class="parmname">Default Sort Order</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e67 ">The default sort order for the
                  <samp class="parmname">Discussion</samp> and
                  <samp class="parmname">Topic</samp> feed types. Presents site
                  members and guests with the initial experience that you
                  intend. If users choose to change the sort order in their
                  view, their selection sticks.
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e64 ">
                  <samp class="parmname">Post Style</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e67 ">Choose to expand or collapse post comments by
                  default.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e64 ">
                  <samp class="parmname">Let members search feeds</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e67 ">
                  <p>Choose to let site members search an individual
                    feed.</p>
                  <p style="margin-bottom:0;">Search isn’t supported on the
                    <samp class="parmname">Topic</samp> feed type.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e64 ">
                  <samp class="parmname">Let members sort feeds</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e67 ">Choose to let site members sort a feed. When sorting is
                  enabled, members can sort a feed by the latest posts or most
                  recent activity.</td>

              </tr>
            </tbody>
          </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Users who unfollow topics, users, or records stop seeing posts regarding those topics users or records from the time they unfollow. Older posts about those topics, users, or records are still visible on the feed.

Sample Feed component

![Image of a Feed in a community.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/feed_component.png)

Each feed type comes with a set of filters for limiting what’s shown in the feed. This table lists and describes filter types, and it pairs filters with the feeds where they’re available.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The Bookmarks feed doesn’t have any filters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72859e241">Filter Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72859e243">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72859e245">Feed Types</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Filter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e241 ">All Updates</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e243 ">Shows all posts in a feed. No comments are shown. Click a post's
                  date and timestamp to navigate to its detail view. The detail view
                  includes all comments on the post.</td>
                <td data-label="Feed Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e245 ">
                  <ul>
                    <li>Group or Record</li>
                    <li>My Feed</li>
                    <li>User Profile</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Filter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e241 ">All Questions</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e243 ">Shows all the questions in the feed.</td>
                <td data-label="Feed Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e245 ">
                  <ul>
                    <li>Discussion</li>
                    <li>Group or Record</li>
                    <li>My Feed</li>
                    <li>Topic</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Filter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e241 ">Questions with Best Answer</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e243 ">Shows all questions with an answer that is marked as
                  best.</td>
                <td data-label="Feed Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e245 ">
                  <ul>
                    <li>Discussion</li>
                    <li>Group or Record</li>
                    <li>My Feed</li>
                    <li>Topic</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Filter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e241 ">Questions with No Best Answer</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e243 ">Shows all questions with answers, none of which is marked as
                  best.</td>
                <td data-label="Feed Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e245 ">
                  <ul>
                    <li>Discussion</li>
                    <li>Group or Record</li>
                    <li>My Feed</li>
                    <li>Topic</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Filter Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e241 ">Unanswered Questions</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e243 ">Shows the questions that aren’t answered.</td>
                <td data-label="Feed Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d72859e245 ">
                  <ul>
                    <li>Discussion</li>
                    <li>Group or Record</li>
                    <li>My Feed</li>
                    <li>Topic</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")