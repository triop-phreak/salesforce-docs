---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8281412234b940774fff0fd36b6cd6d532db79e2a524eb7751fb5ace95ad0769
title: Customizable User Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_user_settings_customizable.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_user_settings_customizable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14a50ca9b72fe4069700cd6c1b2685ea58854fa3734fbdf24b8b9090e71b93c0
description: The Customizable User Settings component enables your users to customize their site settings.
products:
  - Experiences
release: "264"
---
# Customizable User Settings

The Customizable User Settings component enables your users to customize their site settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The Customizable User Settings component replaces the User Settings component, which was deprecated in Winter ’21.

The customizable user site settings include changing language, locale, and time zone so that the site is localized appropriately. A user can also see their username, change their email or password, and deactivate their account. Users can choose to show their profile details to guest users who aren’t logged in to the site. They can also choose to receive email based on events in the site. If users don’t want to receive email about events in the site, they can disable email notifications. You can customize the labels on many of these fields.

1. Select the **Customizable User Settings** component on the page.
2. In the property editor, configure the properties for the component.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:28.000000000000004%">
              <col style="width:72%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73249e61">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73249e64">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">User Settings Header</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable label for the settings page. Default text is <strong class="uicontrol">My
                    Settings</strong>.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">User ID</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Value automatically retrieved by the system.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Account Tabs</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Account Management Tab Title</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable label for the Account Management tab. This tab's account
                  details. Default text is <strong class="uicontrol">Account Management</strong>.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Connected Sources Tab Title</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable label for the Connected Sources tab. This tab lists external
                  and other data sources to which the user is connected. Default text is
                  <strong class="uicontrol">Connected Sources</strong>.
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Hide the Connected Sources tab</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Prevents the Connected Sources tab from appearing on the Customizable User
                  Settings component.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Location</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname"> Section Header</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable label for the Location section. This section includes
                  language, locale, and time zone fields. Default text is
                  <strong class="uicontrol">Location</strong>.
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Profile Visibility</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Hide section</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Prevents the Profile Visibility section from appearing on the Customizable
                  User Settings component.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname"> Section Header</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable label for the Profile Visibility section. This section
                  includes the option to restrict what others can see on a user’s profile page.
                  Default text is <strong class="uicontrol">Profile Visibility</strong>.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname"> Section Description</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable description of the Profile Visibility section. Default text is
                  <strong class="uicontrol">Customize who is able to see what on your profile
                    page.</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname"> Section Hint Text</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable hint text that appears when users hover over the help icon
                  next to the description. It defines each visibility level. Default text is
                  <strong class="uicontrol">Restricted: Visible to the users who created the site. Members:
                    Visible to logged-in members. Public: Visible to anyone viewing pages, logged
                    in or not.</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Email Notifications</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">&nbsp;</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Hide section</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Prevents email notifications from appearing in a user’s personal Chatter
                  settings.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname"> Section Header</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable label for the Email Notification section. The section includes
                  options for enabling or disabling all or some email notifications. Default text
                  is <strong class="uicontrol">Email Notifications</strong>.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname"> Section Description</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable description of the section that lists the various actions that
                  send email notifications. Default text is <strong class="uicontrol">When email notifications
                    are enabled</strong>.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Hide feed notification options</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Prevents feed and post notifications from appearing in a user’s personal
                  Chatter settings.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Account Details</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">
                  <p style="margin-bottom:0;">If you have a Mobile Publisher for Experience Cloud app listed on the App
                    Store, it’s recommended that you customize the Deactivate Account Button
                    label, and other Deactivate Account user settings, to use the term
                    <strong class="uicontrol">Delete</strong> rather than <strong class="uicontrol">Deactivate</strong>.
                    <a href="https://help.salesforce.com/s/articleView?id=000364042&amp;type=1&amp;language=en_US" target="_blank">Learn more about this requirement</a>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname"> Section Header</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable label for the Account Details section. This section includes
                  the deactivate account fields. Default text is <strong class="uicontrol">Account
                    Details</strong>.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname"> Hide the Deactivate Account section</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">
                  <p>Deselect to show the Deactivate Account section on your user's My Settings
                    page.</p>
                  <p style="margin-bottom:0;">Before showing the Deactivate Account section, enable the
                    <strong class="uicontrol">User Self Deactivate</strong> setting from <span class="menucascade"><strong class="uicontrol">Setup </strong> | <strong class="uicontrol">User Management Settings</strong></span>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Deactivate Account Section Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable label for the Deactivate Account section. Default text is
                  <strong class="uicontrol">Deactivate Account</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Deactivate Account Button Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable label for the Deactivate Account button. Default text is
                  <strong class="uicontrol">Deactivate My Account</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Deactivate Account Confirmation Title</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable title of the confirmation message. Default text is
                  <strong class="uicontrol">Deactivate your account?</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Deactivate Account Confirmation Message</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable text of the confirmation message body. Default text is
                  <strong class="uicontrol">After you deactivate your account, you'll lose access to this
                    site.</strong>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Deactivate Account Confirmation Button Label</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable label of the button for the popup confirmation message.
                  Default text is <strong class="uicontrol">Got It</strong></td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e61 ">
                  <samp class="parmname">Deactivate Account Error Message”</samp>
                </td>

                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d73249e64 ">Customizable error message displayed if the user is unable to initiate
                  deletion of their account. Default text is <strong class="uicontrol">Something went wrong.
                    Contact your site administrator.</strong></td>

              </tr>
            </tbody>
          </table>

For orgs where Single Sign-On (SSO) is enabled, consider hiding the Change Password link on a user’s My Settings page.

- In Setup, create a permission set, for example Single Sign On Link.
- In System permissions, set “Is Single Sign-On Enabled” to On.
- Assign the permission set to appropriate users in your org.

The “Change password” page no longer appears on their My Settings page.

#### See Also

- [Which Components Can I Use with Each Aura Template?](https://help.salesforce.com/s/articleView?id=experience.rss_component_reference_table.htm&release=264.0.0&type=5 "Aura site templates, such as Customer Service and Partner Central, are each composed of pages, which in turn are made up of customizable components. Consult this table to find out which Aura template each component can be used in, and when the component became available.")
- [_Set Up and Maintain Your Salesforce Organization_: Enable User Self-Deactivation](https://help.salesforce.com/s/articleView?id=platform.users_deactivate_external_option.htm&type=5&language=en_US)
- [_Set Up and Maintain Your Salesforce Organization_: Let Users Scramble Their User Data](https://help.salesforce.com/s/articleView?id=platform.users_scramble_user_setting.htm&type=5&language=en_US)
- [_Data Protection and Privacy_: Data Deletion for Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=xcloud.data_deletion_communities.htm&type=5&language=en_US)
- [_Data Protection and Privacy Help_: Data Deletion for the Salesforce Platform](https://help.salesforce.com/s/articleView?id=xcloud.data_deletion_platform.htm&type=5&language=en_US)