---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5ac1c6fb3286e43a6936e4f5c71f61e4439ac24dd64c423520c9cf45483107b
title: Chatter Post Visibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_post_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_post_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0d8dbc2c8bc3e305a3f1dc82fb5df49aeb10175212d7daa825a222925fff1cb
description: Learn where you can post in Chatter, who can see your posts, and whose posts you can see.
products:
  - Experiences
release: "264"
---
# Chatter Post Visibility

Learn where you can post in Chatter, who can see your posts, and whose posts you can see.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Anyone except [customers](https://help.salesforce.com/s/articleView?id=experience.collab_external_overview.htm&release=264.0.0&type=5 "Chatter customers are people outside your company's email domains. Customers can see only the groups they're invited to. They can interact only with members of those groups. Customers can’t see any Salesforce information.") can see your posts on your profile, and the people who follow you can see your posts in their Chatter feed. However, if you change a record, only the people who have permission to see the record can see the record update in a feed.

In Chatter, you see updates only from the people and records that you follow. Follow more records and people to see more updates in the Chatter feeds on your Home and Chatter tabs. In Salesforce Classic, click **People** on the Chatter tab to find a list of the people in your organization to follow or unfollow.

The posts that you add to a group are also visible on your profile. But who sees that post depends on the [group type](https://help.salesforce.com/s/articleView?id=experience.collab_group_editing.htm&release=264.0.0&type=5 "To change a Chatter group’s owner, edit group settings. Only the current group owner and people with the Modify All Data permission can change the owner."). For example, when you post to a group that is:

- Public, anyone except customers can see the post on your profile.
- Private, only other group members can see the post on your profile.
- Private and allows customers, all members can see the post in the group. Customers who are members of the group can see your posts on the group page but not on your profile.
- Unlisted, only group members and users with Manage Unlisted Groups permission can see the post on your profile. Customers who are members of the group can see your posts on the group page but not on your profile.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note Posts that are created on an Experience Cloud site are visible only within that site. If you try to access a post on an Experience Cloud site from your Salesforce org or from a different site, you get an error message that the post was deleted. To view the post, log in to the Experience Cloud site where the post was created. This issue doesn’t occur if the site is configured to allow guest user access.

This table describes where you can post and where your post appears.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11087e139">I’m posting on </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11087e142">I can post to</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11087e145">Who gets my post directly?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11087e148">Where does my post appear?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11087e151">File Considerations</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="I’m posting on" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d11087e139 ">Home tab, Chatter tab, or my profile</td>

            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">My followers</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">
              <ul>
                <li>People following you see your post in the What I Follow feed.</li>

                <li>People who are mentioned in the post see the post in the What I Follow, To Me,
                  and profile feeds.</li>

              </ul>
            </td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">
              <ul>
                <li>Everyone who navigates to your profile can see your post on your profile.</li>

                <li>Your post appears in feed search results.</li>

                <li>Everyone can see your post in the All Company feed (Salesforce Classic).<a name="fnsrc_1" href="#fntarg_1"><sup>1</sup></a></li>

              </ul>
            </td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">If you attach a file to the post, the file is available to all employees. The
              file also shows up in search results and file lists.</td>

          </tr>
          <tr class="">
            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">A public group</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">
              <ul>
                <li>Members of this group see your post in the What I Follow feed.</li>

                <li>Group members who are mentioned in the post see the post in the What I Follow,
                  To Me, and profile feeds.</li>

              </ul>
            </td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">
              <ul>
                <li>Everyone who navigates to the group can see your post on the group page.</li>

                <li>Your post appears in feed search results.</li>

                <li>Everyone can see your post in the All Company feed.</li>

              </ul>
            </td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">If you attach a file to the post, the file is available to anyone who has
              access to the group. The file also appears in search results and on file
              lists.</td>

          </tr>
          <tr class="">
            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">A private group</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">
              <ul>
                <li>Members of this group see your post in the What I Follow feed.</li>

                <li>Group members who are mentioned in the post see the post in the What I Follow,
                  To Me, and profile feeds.</li>

              </ul>
            </td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">Only members of the group see your post in the group feed, feed search results,
              and the All Company feed.</td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">If you attach a file to the post, the file is available to anyone who has
              access to the group. The file also appears in search results and on file
              lists.</td>

          </tr>
          <tr class="">
            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">An unlisted group</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">
              <ul>
                <li>Members of this group see your post in the What I Follow feed.</li>

                <li>Group members who are mentioned in the post see the post in the What I Follow,
                  To Me, and profile feeds.</li>

              </ul>
            </td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">Only group members and users with Manage Unlisted Groups permission see your
              post in the group feed, the All Company feed, and on your profile.</td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">If you attach a file to the post, the file is viewable and searchable by anyone
              who has access to the group.</td>

          </tr>
          <tr class="">
            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">A customer group</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">
              <ul>
                <li>Members of this group see your post in the What I Follow feed.</li>

                <li>Group members who are mentioned in the post see the post in the What I Follow,
                  To Me, and profile feeds.</li>

              </ul>
            </td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">Only members of the group see your post in the group feed, feed search results,
              and the All Company feed. Members include employees and customers.</td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">If you attach a file to the post, the file is available to anyone who has
              access to the group. The file also appears in search results and on file
              lists.</td>

          </tr>
          <tr class="">
            <td data-label="I’m posting on" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d11087e139 ">Topic detail page</td>

            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">My followers</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">
              <ul>
                <li>People who follow you see your post in the What I Follow feed.</li>

                <li>People who are mentioned in the post see the post in the What I Follow, To Me,
                  and profile feeds.</li>

              </ul>
            </td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">
              <ul>
                <li>Everyone can see your post on the topic detail page.</li>

                <li>Everyone who navigates to your profile can see your post on your profile.</li>

                <li>Your post appears in feed search results.</li>

                <li>Everyone can see your post in the All Company feed.</li>

              </ul>
            </td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">If you attach a file to the post, the file is available to all employees. The
              file also appears in search results and on file lists.</td>

          </tr>
          <tr class="">
            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">A public group</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">
              <ul>
                <li>Members of this group see your post in the What I Follow feed.</li>

                <li>Group members who are mentioned in the post see the post in the What I Follow,
                  To Me, and profile feeds.</li>

              </ul>
            </td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">
              <ul>
                <li>Everyone can see your post on the topic detail page.</li>

                <li>Everyone who navigates to the group can see your post on the group page.</li>

                <li>Your post appears in feed search results.</li>

                <li>Everyone can see your post in the All Company feed.</li>

              </ul>
            </td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">If you attach a file to the post, the file is available to anyone who has
              access to the group. The file also appears in search results and on file
              lists.</td>

          </tr>
          <tr class="">
            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">A private group</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">
              <ul>
                <li>Members of this group see your post in the What I Follow feed.</li>

                <li>Group members who are mentioned in the post see the post in the What I Follow,
                  To Me, and profile feeds.</li>

              </ul>
            </td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">Only members of the group see your post on the topic detail page, in the group
              feed, feed search results, and the All Company feed.</td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">If you attach a file to the post, the file is available to anyone who has
              access to the group. The file also appears in search results and on file
              lists.</td>

          </tr>
          <tr class="">
            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">A customer group</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">
              <ul>
                <li>Members of this group see your post in the What I Follow feed.</li>

                <li>Group members who are mentioned in the post see the post in the What I Follow,
                  To Me, and profile feeds.</li>

              </ul>
            </td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">
              <p>Only members of the group see your post on the topic detail page, group feed,
                in feed search results, and in the All Company feed. Members include employees and
                customers.</p>
              <p style="margin-bottom:0;">Although customers see your post, they don’t see or have access to
                topics.</p>
            </td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">If you attach a file to the post, the file is available to anyone who has
              access to the group. The file also appears in search results and on file
              lists.</td>

          </tr>
          <tr class="">
            <td data-label="I’m posting on" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e139 ">An unlisted group</td>

            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">You can’t use topics in unlisted groups. You can add a hashtag topic when
              writing a post or comment in an unlisted group. The topic will be formatted as a
              link after you post. However, a topic detail page isn’t created, and the link
              doesn’t work.</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">—</td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">—</td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">—</td>

          </tr>
          <tr class="">
            <td data-label="I’m posting on" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e139 ">Another person’s profile</td>

            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">That person’s profile only</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">
              <ul>
                <li>The person sees your post in their profile feed.</li>

                <li>People who follow both you and this person see your post in the person’s
                  profile feed and the What I Follow feed.</li>

                <li>People who are mentioned in the post see the post in their What I Follow, To
                  Me, and profile feeds.</li>

              </ul>
            </td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">
              <ul>
                <li>Everyone who navigates that person’s profile can see your post on your
                  profile.</li>

                <li>Your post appears in feed search results.</li>

                <li>Everyone can see your post in the All Company feed.</li>

              </ul>
            </td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">If you attach a file to the post, the file is available to all employees. The
              file also appears in search results and on file lists.</td>

          </tr>
          <tr class="">
            <td data-label="I’m posting on" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e139 ">A public group</td>

            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">To the public group only</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">
              <ul>
                <li>Members of this group see your post in the What I Follow feed.</li>

                <li>Group members who are mentioned in the post see the post in the What I Follow,
                  To Me, and profile feeds.</li>

              </ul>
            </td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">
              <ul>
                <li>Everyone who navigates to the group can see your post on the group page.</li>

                <li>Your post appears in feed search results.</li>

                <li>Everyone can see your post in the All Company feed.</li>

              </ul>
            </td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">If you attach a file to the post, the file is available to anyone who has
              access to the group. The file also appears in search results and on file
              lists.</td>

          </tr>
          <tr class="">
            <td data-label="I’m posting on" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e139 ">A private group</td>

            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">To the private group only</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">
              <ul>
                <li>Members of this group see your post in the What I Follow feed.</li>

                <li>Group members who are mentioned in the post see the post in the What I Follow,
                  To Me, and profile feeds.</li>

              </ul>
            </td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">Only members of the group see your post in the group feed, in feed search
              results, and in the All Company feed. If someone is both a member of the private
              group and one of your followers, they see your post on your profile page
              feed.</td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">If you attach a file to the post, the file is available to anyone who has
              access to the group. The file also appears in search results and on file
              lists.</td>

          </tr>
          <tr class="">
            <td data-label="I’m posting on" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e139 ">An unlisted group</td>

            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">To the unlisted group only</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">
              <ul>
                <li>Members of this group and users with Manage Unlisted Groups permission see
                  your post in the What I Follow feed.</li>

                <li>Group members who are mentioned in the post see the post in the What I Follow,
                  To Me, and profile feeds.</li>

              </ul>
            </td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">Only members of the group see your post in the group feed, feed search results,
              and the All Company feed.</td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">If you attach a file to the post, the file is viewable and searchable by anyone
              who has access to the group.</td>

          </tr>
          <tr class="">
            <td data-label="I’m posting on" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e139 ">A customer group</td>

            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">To the customer group only</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">
              <ul>
                <li>Members of this group see your post in the What I Follow feed.</li>

                <li>Group members who are mentioned in the post see the post in the What I Follow,
                  To Me, and profile feeds.</li>

              </ul>
            </td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">Only members of the group see your post in the group feed, feed search results,
              and the All Company feed. Members include employees and customers.</td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">If you attach a file to the post, the file is available to anyone who has
              access to the group. The file also appears in search results and on file
              lists.</td>

          </tr>
          <tr class="">
            <td data-label="I’m posting on" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e139 ">A record page</td>

            <td data-label="I can post to" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e142 ">To the record only</td>

            <td data-label="Who gets my post directly?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e145 ">
              <ul>
                <li>Everyone who is following the record and who has permission to access the
                  record sees your post in the What I Follow feed.</li>

                <li>People who are mentioned in the post and who have permission to access the
                  record see the post. They see the post in the What I Follow, To Me, and profile
                  feeds.</li>

              </ul>
            </td>

            <td data-label="Where does my post appear?" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e148 ">Everyone with permission to access the record can see your post. They see the
              post on the record detail page, in your profile, feed search results, and the All
              Company feed.</td>

            <td data-label="File Considerations" class="slds-cell-wrap" style="vertical-align:top;" headers="d11087e151 ">If you attach a file to the post, the file is associated with the record.
              Everyone who has sharing rights to the record has access to the file.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note You can’t create posts on archived groups. Comments on existing posts in an archived group follow the same visibility settings as before the group was archived.

[1](#fnsrc_1) This footnote applies to all mentions of the All Company feed in this table: The Company Highlights feed in Lightning Experience shows the post, depending on its popularity ranking and engagement (such as comments, likes, and views).