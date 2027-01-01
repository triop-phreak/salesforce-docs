---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4393e6bf6a49831deeffc765b6e8bdeb0ab2a1fff5638e0f6f30e1aafe60eef
title: Enable Self-Service Features and Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/customize_selfserviceenable.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.customize_selfserviceenable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a89cec3be1881b497e98030fdcce8dcd0453fa78bd857a25bab53e46ae5f53db
description: Customize Self-Service by enabling features and settings.
products:
  - Service Cloud
release: "264"
---
# Enable Self-Service Features and Settings

Customize Self-Service by enabling features and settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d28007e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e54 ">To set up the Self-Service portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e54 ">Manage Self-Service Portal</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e54 ">To modify Self-Service pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e54 ">
              <p>Manage Self-Service Portal </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;"> Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note Starting with Spring '12, the Self-Service portal isn't available for new Salesforce orgs. Existing orgs continue to have access to the Self-Service portal.

1. From Setup, enter Self Service Portal in the Quick Find box, then select **Settings**.
2. Click **Self-Service Setup** on the Self-Service Settings page.
3. Set these options.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28007e130">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28007e133">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Login Enabled</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">Lets users log in to the Self-Service portal.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Edit Self-Service Users</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">Displays the <strong class="uicontrol">Enable Self-Service</strong> button on
                  the contact detail pages. Or, for contacts in which Self-Service is
                  already enabled, the <strong class="uicontrol">View Self-Service</strong> button
                  displays.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Logout URL</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">The URL of the web page that’s displayed when users log out of the
                  Self-Service portal, for example,
                  <samp class="filepath">http://www.acme.com</samp>. If a logout URL is not
                  specified, the <strong class="uicontrol">Logout</strong> button does not display
                  to users.
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Default Case Origin</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">The default origin assigned to all cases submitted via the
                  Self-Service portal. Available values are taken from your
                  organization's <samp class="parmname">Case Origin</samp> picklist. You can
                  assign different default origins for cases submitted via Self-Service
                  and Web-to-Case.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname" id="customize_selfserviceenable__casesvisibleinssp"><a name="customize_selfserviceenable__casesvisibleinssp"><!-- --></a>New Cases Visible in
                    Portal</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">
                  <p>
                    <span id="customize_selfserviceenable__NewCasesVisibleOptionText1"><a name="customize_selfserviceenable__NewCasesVisibleOptionText1"><!-- --></a>Automatically selects the
                      <samp class="parmname">Visible in Self-Service Portal</samp> checkbox for
                      all new cases, including cases created via Web-to-Case,
                      Email-to-Case, and On-Demand Email-to-Case.</span>
                  </p>
                  <p style="margin-bottom:0;" id="customize_selfserviceenable__NewCasesVisibleOptionText2"><a name="customize_selfserviceenable__NewCasesVisibleOptionText2"><!-- --></a>Regardless of this default, users
                    creating cases can manually set the <samp class="parmname">Visible in
                      Self-Service Portal</samp> checkbox.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Enable Solution Browsing</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">
                  <p>Enables solution categories in the Self-Service portal so that
                    customers can browse solutions by category. </p>
                  <p style="margin-bottom:0;">If multilingual
                    solutions is enabled, you can translate solution
                    categories.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Top-Level Category for Self-Service Portal</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">
                  <p>The top-level category accessible by customers in the Self-Service
                    portal. Customers can view all solutions marked <samp class="parmname">Visible in
                      Self-Service Portal</samp> in this category and its
                    subcategories. </p>
                  <p style="margin-bottom:0;">Leave this setting blank to let customers view all
                    solutions marked <samp class="parmname">Visible in Self-Service
                      Portal</samp> in all categories. </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Case Record Type</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">The record type to assign to any case submitted via the
                  Self-Service portal.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">"From" Email Address</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">
                  <p>The email address from which all new user and password emails are
                    sent, for example, <samp class="filepath">support@acme.com</samp>. When this
                    field is blank, Salesforce uses:</p>
                  <ul>
                    <li>The Automated Case User's email address for users who receive
                      an email with a temporary password by clicking <strong class="uicontrol">Forgot
                        your password?</strong> on the Login Page of the
                      Self-Service portal. The Automated Case User is specified on the
                      Support Settings page in Setup.</li>
                    <li>The email address of the user who last posted a comment for
                      users who receive a case comment notification email.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">"From" Email Name</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">
                  <p>The name that’s associated with the “From” Email
                    Address, for example, “Acme Customer Support.” When this
                    field is blank, Salesforce uses: </p>
                  <ul>
                    <li>Your organization's name for users who receive an email with a
                      temporary password by clicking <strong class="uicontrol">Forgot your
                        password?</strong> on the Login Page of the Self-Service
                      portal.</li>
                    <li>The name of the user who last posted a comment for users who
                      receive a case comment notification email.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">New User Template</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">The email template used to send a username and initial password to
                  all newly enabled Self-Service users. Self-Service automatically
                  selects a sample template for you, but you can modify the sample or
                  create your own email template. This template must be marked as
                  “Available for Use.”</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">New Password Template</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">The email template used to send a new password to existing
                  Self-Service users when you reset their passwords or when they reset
                  their own passwords by clicking <strong class="uicontrol">Forgot your
                    password?</strong> on the Login Page of the Self-Service portal.
                  Self-Service automatically selects a sample template for you, but you
                  can modify the sample or create your own email template. This template
                  must be marked as “Available for Use.”</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Enable Notification Email on New Case Comment</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">
                  <p>When selected, indicates that the <samp class="parmname">Send Customer
                      Notification</samp> option on a case comment is
                    displayed.</p>
                  <p style="margin-bottom:0;">Even if this checkbox is not selected, the
                    <samp class="parmname">Send Customer Notification</samp> option still
                    displays on cases if you have enabled email notifications to
                    contacts who are not members of your Self-Service
                    portal.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">New Comment Template</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">
                  <p>The email template used to send a notification to Self-Service
                    users when a public comment is added to one of their cases.
                    Self-Service automatically selects a sample template for you, but you
                    can modify the sample or create your own email template. This template
                    must be marked as “Available for Use.”</p>
                  <p style="margin-bottom:0;">Note that case
                    owners are sent a separate notification that you can't
                    customize.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Enable Case Auto-Response Rules for Self-Service
                    Cases</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">Indicates if cases submitted through your Self-Service portal
                  trigger your auto-response rules.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Case Creation Template</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">The email template to use when cases submitted through your
                  Self-Service portal do not match any auto-response rules.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Maximum Page Width</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">The maximum pixel width of the Self-Service pages from Salesforce.
                  If hosting the portal yourself, <samp class="parmname">Maximum Page
                    Width</samp> is the width of the inner HTML frame on your
                  Self-Service login page.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Minimum Page Height</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">The minimum pixel height of the Self-Service pages from
                  Salesforce.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Style Sheet URL</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">
                  <p>The complete, publicly accessible URL of your organization's
                    Self-Service style sheet, for example,
                    “http://www.acme.com/styles/selfservice.css.”</p>
                  <p style="margin-bottom:0;">If
                    you use a predefined color theme, leave this field
                    blank.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Color Theme</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">Use one of Salesforce's color themes if you do not have your own
                  style sheet to use. Click the <strong>View</strong> link to see template
                  settings. </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Case Single Term</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">Term used on the Self-Service portal instead of
                  “case” (singular form).</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Case Plural Term</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">Term used on the Self-Service portal instead of
                  “cases” (plural form).</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Solution Single Term</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">Term used on the Self-Service portal instead of
                  “solution” (singular form).</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e130 ">
                  <samp class="parmname">Solution Plural Term</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28007e133 ">Term used on the Self-Service portal instead of
                  “solutions” (plural form).</td>

              </tr>
            </tbody>
          </table>
4. Click **Save** to save your Self-Service settings.

#### See Also

- [Set Up Your Self-Service Portal](https://help.salesforce.com/s/articleView?id=service.customize_selfservice.htm&release=264.0.0&type=5 "Self-Service provides an online support channel for your customers, allowing them to resolve their inquiries without contacting a customer service rep.")