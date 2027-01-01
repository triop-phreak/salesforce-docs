---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5249e2075d7fd75973b624c34f2934a82d83458b5bbe6c6998fd1ada473f1a73
title: User Profile Menu
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_user_profile_menu.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_user_profile_menu.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 049e21fd940730e54d588589944a29da6792340c6865988bd42373e0573d6f3a
description: The User Profile Menu component displays a user's name (or nickname) and profile picture. It also displays a dropdown from which users can navigate to their profile, open a case, access their locale and email notification settings, and log out. External users can also access and manage their account. If the user isn’t logged in, a Login button appears in the header.
products:
  - Experiences
release: "264"
---
# User Profile Menu

The User Profile Menu component displays a user's name (or nickname) and profile picture. It also displays a dropdown from which users can navigate to their profile, open a case, access their locale and email notification settings, and log out. External users can also access and manage their account. If the user isn’t logged in, a Login button appears in the header.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The User Profile Menu component replaces the Profile Header component in sites based on Winter ’18 and later versions of Experience Builder templates.

Each template comes with its own default user profile menu, which can be customized as needed. For example, for the B2B Store template, the link that buyers click to view their account record shows account information on the My Account page. All other templates display external user account information in the generic Record Detail page.

Users can’t customize the profile photo functionality in the profile menu. Instead, they edit all profile information from the profile details page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note If displaying a nickname is enabled in the site, this component shows the nickname instead of the user’s name. The user’s reputation level displays only if reputation is enabled in the site.

1. In the page you’re configuring, select the **User Profile Menu** component.
2. In the property editor, configure the properties for the component.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:28.000000000000004%">
              <col style="width:72%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10228e70">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10228e73">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e70 ">
                  <samp class="parmname">Case Filter Name or IkD</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e73 ">
                  <p>The name or ID of the list view that displays the
                    user's cases. This value is used throughout the site
                    to display the user's list of cases.</p>
                  <p style="margin-bottom:0;">By default,
                    the template uses the AllOpenCases view, which lets
                    users view any open cases that they have permission to
                    see. Configure sharing to ensure that users see only
                    cases that belong to them. Alternatively, you can use
                    another pre-defined list view or create a custom list
                    view.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e70 ">
                  <samp class="parmname">Include Contact Support</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e73 ">Select to include the option to contact an agent from the
                  profile. </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e70 ">
                  <samp class="parmname">Home Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e73 ">Enter the text shown for the link to the site home page
                  from the user navigation menu. The default is Home.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e70 ">
                  <samp class="parmname">Include My Messages</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e73 ">Include a <strong class="uicontrol">My Messages</strong> link in the
                  profile menu, which shows the number of unread messages in
                  the menu and opens the Messages page when clicked.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e70 ">
                  <samp class="parmname">My Profile Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e73 ">Enter the text shown to indicate a user’s profile. The
                  default is My Profile.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e70 ">
                  <samp class="parmname">Contact Support Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e73 ">Enter the text for the link to the page where the user
                  can open a case. The default is Contact Support.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e70 ">
                  <samp class="parmname">Login Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e73 ">Enter the text for the link to log in to the site. The
                  default is Login.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e70 ">
                  <samp class="parmname">Logout Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e73 ">Enter the text for the link to log out from the site. The
                  default is Log Out.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e70 ">
                  <samp class="parmname">Experience Builder Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e73 ">Enter the text for the link to the Experience Builder page. The default is <kbd>Experience
                    Builder</kbd>. This link appears only for users
                  with permissions to manage the site.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e70 ">
                  <samp class="parmname">Site Setup Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e73 ">Enter the text for the link to the setup page for sites.
                  The default is Site Setup. This link is shown to users with
                  permissions to create or modify the site’s administration
                  settings.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e70 ">
                  <samp class="parmname">User Settings Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e73 ">Enter the text for the link to access an authenticated
                  user’s personal settings for the site. The default is My
                  Settings.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e70 ">
                  <samp class="parmname">Show User Settings in Menu</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e73 ">Select this option to show user settings in the profile
                  dropdown list. </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e70 ">
                  <samp class="parmname">My Account Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d10228e73 ">
                  <p>Enter the text for the link that external users click to
                    view their account record. The default is My Account. This
                    feature is available in the Spring ’16 version of the
                    Customer Service template and later.</p>
                  <p style="margin-bottom:0;">External site members
                    who access the My Account link see their account details
                    based on the configuration of the Record Detail
                    page.</p>
                </td>

              </tr>
            </tbody>
          </table>