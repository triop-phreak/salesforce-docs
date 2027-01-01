---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eff8486959ceccde4cda8825432be67b41fe642f54d6bba285c8cd6895f2e301
title: Profile Header
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_profile_header.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_profile_header.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dde67aa6a39ec1f17fd52fb75f6928aa8731c99b0466db68a9d75014c32f243
description: The Profile Header component displays a user's name (or nickname) and profile picture. It also displays a dropdown that lets users navigate to their profile, open a case, access their locale and email notification settings, or log out of the site. External users can also access and manage their account. If the user isn't logged in, a Login button appears in the header.
products:
  - Experiences
release: "264"
---
# Profile Header

The Profile Header component displays a user's name (or nickname) and profile picture. It also displays a dropdown that lets users navigate to their profile, open a case, access their locale and email notification settings, or log out of the site. External users can also access and manage their account. If the user isn't logged in, a Login button appears in the header.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The User Profile Menu component replaces the Profile Header component in sites based on Winter ’18 and later versions of Experience Builder templates.

Users can’t customize the profile photo functionality in the profile header—they need to edit all profile information from the profile details page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note If nickname display is enabled in the site, this component shows the nickname instead of the user’s name. The user’s reputation level displays only if reputation is enabled in the site.

1. Select the **Profile Header** component in the page you're configuring.
2. In the property editor, configure the properties for the component.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:28.000000000000004%">
              <col style="width:72%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102815e65">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102815e68">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e65 ">
                  <samp class="parmname">Case Filter Name or ID</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e68 ">
                  <p>The name or ID of the list view that displays the user's
                    cases. This value is used throughout the site to display the
                    user's list of cases.</p>
                  <p style="margin-bottom:0;">By default, the template uses the
                    AllOpenCases view, which lets users view any open cases
                    that they have permission to see. Configure sharing to
                    ensure that users see only cases that belong to them.
                    Alternatively, you can use another pre-defined list view
                    or create a custom list view.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e65 ">
                  <samp class="parmname">Include Contact Support</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e68 ">Select this checkbox to include the option to contact an
                  agent from the profile. </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e65 ">
                  <samp class="parmname">Home Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e68 ">Enter the text you want to show for the link to the site
                  home page from the user navigation menu. The default text is
                  <kbd>Home</kbd>.
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e65 ">
                  <samp class="parmname">View Profile Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e68 ">Enter the text you want to show for the link to the
                  profile detail page. The default text is <kbd> View
                    Profile</kbd>.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e65 ">
                  <samp class="parmname">Contact Support Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e68 ">Enter the text you want to show for the link to the page
                  where the user can open a case. The default text is
                  <kbd>Contact Support</kbd>.
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e65 ">
                  <samp class="parmname">Login Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e68 ">Enter the text you want to show for the link to log in to
                  the site. The default text is
                  <kbd>Login</kbd>.
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e65 ">
                  <samp class="parmname">Logout Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e68 ">Enter the text you want to show for the link to log out
                  from the site. The default text is <kbd>Log
                    Out</kbd>.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e65 ">
                  <samp class="parmname">Experience Management</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e68 ">Enter the text you want to show for the link to the Experience Management
                  page. This link only appears for users with permissions to manage the
                  site.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e65 ">
                  <samp class="parmname">Setup Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e68 ">Enter the text you want to show for the link to the setup
                  page for sites. The default text is <kbd>Site
                    Setup</kbd>. This link is shown to users with
                  permissions to create or modify the site’s administration
                  settings.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e65 "><samp class="parmname">User Settings</samp> (Customer Service
                  template only)</td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e68 ">Enter the text you want to show for the link to access an
                  authenticated user’s personal settings for the site. The
                  default text is <kbd>My Settings</kbd>.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e65 "><samp class="parmname">Show User Settings in Menu</samp> (Customer
                  Service template only)</td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e68 ">Select this checkbox to show user settings in the profile
                  dropdown list. </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e65 "><samp class="parmname">My Account Label</samp> (Customer Service
                  template only)</td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d102815e68 ">
                  <p>Enter the text you want to show for the link that
                    external users click to view their account record. The
                    Default text is <kbd>My Account</kbd>. This
                    feature is available in the Spring ’16 version of the
                    Customer Service template and later.</p>
                  <p style="margin-bottom:0;" id="rss_profile_header__my_account_link"><a name="rss_profile_header__my_account_link"><!-- --></a>External site members who access the My Account link
                    see their account details based on the configuration of
                    the Record Detail page.</p>
                </td>

              </tr>
            </tbody>
          </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_example.png)

Example Sample Profile Header component:

![Profile header with profile navigation menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/napili_profile_navigation_menu.png)

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")