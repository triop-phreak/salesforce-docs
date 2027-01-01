---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a295f86c7df699ccdcefbc3fb65326fc61f1791d88416842a455eb494060987
title: User Profile Detail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_user_profile_body.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_user_profile_body.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f63444a8f246bfa140e3abbcdd9d014ee16cbc569cbf7173da1a18284ac595ed
description: The User Profile Detail component shows details about a user including contact information, profile photo, Chatter statistics, and topics the user is knowledgeable about. On other users’ profiles, it also shows a Follow button.
products:
  - Experiences
release: "264"
---
# User Profile Detail

The User Profile Detail component shows details about a user including contact information, profile photo, Chatter statistics, and topics the user is knowledgeable about. On other users’ profiles, it also shows a Follow button.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

Chatter statistics for the site include number of posts and comments, likes received, followers, and people the user is following. Knowledgeable About shows top topics that people know about, so the site can quickly see areas of expertise. Topic knowledge is calculated based on factors such as best answers, mentions, or likes on questions and posts.

If nickname display is enabled for the site, the nickname is shown in place of the full name when a user views another user’s profile. The full name is shown when a user views their own profile.

1. Select the **User Profile Detail** component in the page you’re configuring.
2. To view properties for the component, select the Properties pane:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:28.000000000000004%">
              <col style="width:72%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63040e80">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d63040e83">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d63040e80 ">
                  <samp class="parmname">User ID</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d63040e83 ">The system supplies this value so that authenticated
                  users can view their own information. Don’t update this
                  field.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d63040e80 ">
                  <samp class="parmname">Show Influence Section</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d63040e83 ">To show the user’s reputation scores under their photos,
                  select the box.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d63040e80 ">
                  <samp class="parmname">Show user’s reputation score in the Influence
                    section</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d63040e83 ">To show user’s reputation scores in the Influence
                  section, select the box. Otherwise, the user’s reputations
                  scores under their photos.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d63040e80 ">
                  <samp class="parmname">Show Knows About</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d63040e83 ">Determines if the Knowledgeable About list is
                  shown.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d63040e80 ">
                  <samp class="parmname">Show Photo</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d63040e83 ">To show the user’s photo, select the box.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d63040e80 ">
                  <samp class="parmname">Display circular photo</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d63040e83 ">
                  <p>To apply a circular crop to user profile photos, select
                    the box. Otherwise the crop is a square/rectangle.</p>
                  <p style="margin-bottom:0;">Users
                    may must reload their photos so that they fit inside in
                    the cropped area.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d63040e80 ">
                  <samp class="parmname">Maximum Topics Displayed</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d63040e83 ">Enter the maximum number of topics listed for each user,
                  up to a limit of 10.</td>

              </tr>
            </tbody>
          </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample User Profile Detail component:

![User Profile Detail component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/user_profile_body.png)

By default, all the information in a user’s profile is visible to all users in the site, including to unlicensed guest users accessing the site. To limit access to members’ information, use a custom user profile page layout. Hide fields that reveal sensitive information, such as phone, email, title, and manager.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Showing many user fields in a custom layout affects the performance of the profile view. We recommend showing no more than 8 fields. Similarly, consider modifying the fields for unlicensed guest user profiles to show only the necessary information. For example, you could hide the manager field. For detailed instructions on customizing page layouts, see Salesforce Help.