---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 620e5f6d29c36ce10d480e4b32c32324f11655dee2836660a8bd3a287cbfe42f
title: Customize Support Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/customize_supportrules.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.customize_supportrules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54d6649422847847612996d24afdb7af10e2c3ecd1e685921cc21c9a5b304749
description: Support settings can help you automate case management. Choose email templates, default case owner, case notifications, and more.
products:
  - Service Cloud
release: "264"
---
# Customize Support Settings

Support settings can help you automate case management. Choose email templates, default case owner, case notifications, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d22283e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e60 ">To change support settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

From Setup, enter Support Settings in the Quick Find box, then select **Support Settings** and click **Edit**.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22283e106">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22283e109">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Default Case Owner</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">Automatically assign a user or queue to all cases that don't match any case
              assignment rule entries. This user must be
              <samp class="parmname">Active</samp>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Notify Default Case Owner</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">Notify the default case owner when a case is assigned to that user. If the new
              owner is a queue, the notification is sent to the queue email address. Notifications
              are system-generated, and can't be modified.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Record Type Setting</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">
              <p>Indicates which record type to assign to cases created by users applying
                assignment rules. Select either:</p>
              <ul>
                <li><samp class="parmname">Keep the existing record type</samp> if you want new cases to keep
                  the creator's record type</li>
                <li><samp class="parmname">Override the existing record type with the assignee's default record
                    type</samp> if you want to overwrite the creator's record type on new
                  cases</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Automated Case User</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">
              <p>Specify the user you want listed in the case feed items and Case History related
                list for automated case changes. The name of the automated case user is displayed in
                the <strong class="uicontrol">From</strong> field in emails sent by an auto-response rule.
                Automated case changes can occur from assignment rules, auto-response rules,
                escalation rules, On-Demand Email-to-Case, or cases logged in the Self-Service portal.
                Select either: </p>
              <ul>
                <li><samp class="parmname">System</samp> to indicate that an automated process performed an
                  action, such as creating a case or changing a case’s status. When you select
                  System, the lookup field is unavailable. </li>
                <li><samp class="parmname">User</samp> to use the lookup field to specify a user, such as an
                  administrator, to be the Automated Case User. This user must have the System
                  Administrator profile or the Modify All Data, Send Email, and Access Activities permissions. The user
                  must have a verified email address to be an <samp class="parmname">Automated Case
                    User</samp>.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Case Creation Template</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">
              <p>Specify the template used to notify contacts when a support rep manually
                creates a case. The notification is optional; it's triggered by a checkbox on the
                case edit page. This template must be <samp class="parmname">Available for Use</samp>.</p>
              <p>In
                Lightning Experience, to display the send notification checkbox to users, you
                must:</p>
              <ul>
                <li>Specify a case creation template for this setting</li>

                <li>Edit the case page layout properties and select <strong class="uicontrol">Show on edit
                    page</strong> for the Email Notification Checkbox
                  setting</li>

              </ul>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> If <strong class="uicontrol">Select by default</strong> is selected for the email
                      notification checkbox on a page layout, closing a case via a custom quick action
                      triggers the case creation template email. Salesforce treats this action as a
                      case update, not a case closure. To prevent unintended emails, use the standard
                      Close Case action or deselect <strong class="uicontrol">Select by Default</strong> for the
                      email notification checkbox.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Case Assigned Template</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">Specify the template used to notify users that a case was manually assigned to
              them by an administrator or another user. The notification is optional; it's triggered
              by a checkbox on the Change Case Owner page. This template must be <samp class="parmname">Available
                for Use</samp>.Case Assigned templates aren’t
              configurable for Experience Cloud site users.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Case Close Template</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">
              <p>Specify the template used to notify contacts that a case has been closed. The
                notification is optional; it's triggered by a checkbox on the Close Case page. This
                template must be <samp class="parmname">Available for Use</samp>.</p>
              <p style="margin-bottom:0;">Case Close Template is
                available in Aloha as of Summer '21 so Salesforce doesn't auto-assign
                it.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Customer Feedback Survey</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">Specify a survey to send to the case contact when the case is closed. Enable
              Surveys before specifying a survey. By default, the <strong class="uicontrol">Customer Satisfaction
              </strong> survey is set. </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">New Cases Visible in Portal</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">
              <p>Automatically selects the <strong class="uicontrol">Visible in Self-Service Portal</strong>
                checkbox for all new cases, including cases created via Web-to-Case, Email-to-Case,
                and On-Demand Email-to-Case. Regardless of this default, users creating cases can
                manually set the <strong class="uicontrol">Visible in Self-Service Portal </strong>checkbox.</p>
              <p style="margin-bottom:0;">If
                you’re using Digital Experiences, this setting doesn’t apply for partner or customer
                users viewing cases in Experience Builder sites. New case visibility in Experience
                Builder sites is controlled by sharing rules.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Enable Case Comment Notification to Contacts</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">Notify contacts when a case comment has been modified or added to a case. If you
              select this setting, click <samp class="parmname">Case Comment Template</samp> and choose the
              email template to use for these notifications. This template must be
              <samp class="parmname">Available for Use</samp>. Emails can’t be sent to contacts that are
              Self-Service portal users.
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Notify Case Owner of New Case Comments</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">
              <p>Notify the case owner when a user adds a public or private comment to a case.
                If you select this setting, case owners can't opt out of receiving these notices.
                Notices aren't sent to inactive case owners.</p>
              <p style="margin-bottom:0;">In Lightning Experience, email
                notifications aren’t sent when support reps use in-line edit on the case record
                detail page to update the Internal Comments
                field.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Early Triggers Enabled</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">
              <p>Enable early triggers for escalation rules and their actions.</p>
              <p style="margin-bottom:0;">You can set up an
                escalation rule to perform an action when a case has been unresolved for a specific
                number of hours. The <samp class="parmname">Age Over</samp> hour you specify determines when
                Salesforce performs the escalation action. Enable early triggers to ensure that your
                escalation actions are triggered before the <samp class="parmname">Age Over</samp> hour you
                specify.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Enable Suggested Solutions</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">Enable the <strong class="uicontrol">Suggested Solutions</strong> button on case detail
              pages so support reps can propose specific solutions to help resolve
              cases.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Enable Suggested Articles</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">Provide suggested articles on the Articles related list. You can make suggested
              articles available in all Salesforce Knowledge channels except the public knowledge
              base.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Send Case Notifications from System Address</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">
              <p>Use a system email address rather than the user who updated the case’s for
                notifications, case comments, attachments, and assignments. System notifications
                use noreply@salesforce.com as the&nbsp;<strong class="uicontrol">From</strong>&nbsp;email address only
                if no default No-Reply email address is set.</p>
              <p>When notifying a Case Contact
                after creating a public comment, the <strong class="uicontrol">From</strong> field will take
                the email from the commenter.</p>
              <p style="margin-bottom:0;">This setting helps prevent Self-Service or
                Customer Portal users who update their cases from receiving out-of-office emails
                from case owners.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Notify Case Owners when Case Ownership Changes</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">
              <p><em>Automatically</em> select the <samp class="parmname">Send Notification Email</samp>
                checkbox on cases when users change a case owner to another user. This setting helps
                prevent users from forgetting to notify other users that they're the new owner of a
                case. Support reps can still select the send notification checkbox even if you don’t
                enable this setting.</p>
              <p style="margin-bottom:0;">In Salesforce Classic, selecting this option <em>doesn't</em>
                automatically select <samp class="parmname">Send Notification Email</samp> when users
                change a case owner to a queue. However, in Lightning Experience, if you select
                this option, the checkbox is always automatically selected for user and queue
                changes.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Show Closed Statuses in Case Status Field</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">
              <p>Add closed statuses to the <samp class="parmname">Status</samp> field on cases. Support
                reps can close cases without having to click the <strong class="uicontrol">Close Case</strong>
                button and update information on close case page layouts.</p>
              <p>Selecting <samp class="parmname">Show
                  Closed Statuses in Case Status Field</samp> doesn't remove the
                <strong class="uicontrol">Close</strong> button from case list views. Instead, it adds
                Closed to the list of statuses available for users to choose from when they select
                multiple cases and click <strong class="uicontrol">Change Status</strong> on case list
                views.
              </p>
              <p style="margin-bottom:0;"><samp class="parmname">Show Closed Statuses in Case Status Field</samp> is
                supported for standard Case Detail, standard Case list views, and standard Related
                Record components connected to a Case quick action. Custom record Detail, custom
                components, and custom quick actions aren’t supported by this feature in Lightning
                Experience. Standard quick actions are also not supported by this feature in the
                Publisher and Highlight
                panel.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Hide Save &amp; Close Button and Cls Links</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">After selecting <samp class="parmname">Show Closed Statuses in Case Status Field</samp>,
              you can select this checkbox so that the <samp class="parmname">Save &amp; Close</samp> button
              on case edits pages and the <strong class="uicontrol">Cls</strong> links on Cases related lists
              don't display unnecessarily. Instead, users close cases via the
              <samp class="parmname">Status</samp> field and <strong class="uicontrol">Save</strong>
              button.
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Enable Case Feed Actions and Feed Items</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">Enables case feed-specific actions and feed items. When you select this option,
              existing cases are upgraded to the case feed user
              interface.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Size of Email Feed Item Body</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">
              <p>Control the size of email feed items by setting a character limit on the email
                feed item body. You can set the character limit to:</p>
              <ul>
                <li>Small: 400 characters (default)</li>
                <li>Medium: 1200 characters</li>
                <li>Large: 5000 characters</li>
                <li>Custom: A value from 400 through 5000 characters</li>
              </ul>
              <p style="margin-bottom:0;">If an email feed item body exceeds the character limit, users can click
                <strong class="uicontrol">More</strong> to see the rest of the email feed item
                body.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Blank Lines in Email Feed Item Body</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">Save space in the case feed by removing blank lines in the body of email feed
              items.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Collapse Previous Emails in Email Feed Item Body (Salesforce Classic
                Console App)</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">
              <p>In a Salesforce Classic console app, display only the most recent email in the
                email feed item body. </p>
              <p style="margin-bottom:0;">Users can click <strong class="uicontrol">More</strong> to see previous
                emails in the thread. Support reps can also collapse expanded email threads by
                refreshing the browser. This setting applies only to console apps in Salesforce
                Classic.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Enable Default Email Templates or the Default Handler for Email
                Action</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">Use an Apex class to load a default email template or to specify the default
              target fields for the email action on cases.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Enable Email Drafts</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">
              <p>Enables email draft functionality.</p>
              <p style="margin-bottom:0;">If email drafts are enabled, the popout to docked email composer action in the
                toolbar is disabled.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Enable Question-to-Case in Salesforce</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">Let moderators create cases from Chatter questions in your
              organization.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Create Auto-Response Record After Customer’s First
                Email</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">Changes the order of case feed items and records, so that feed items that are
              automatically generated appear after the customer’s first
              email.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Show Email Attachments in Case Attachments Related
                List</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">Displays an email icon in the case Attachments related list next to files that
              were attached from emails. Also displays a Source column in the case Attachments
              related list's list view. This feature is available in Lightning Experience
              only.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Enable Case Merge</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">Lets support reps merge cases and lets developers use the API to merge cases.
              This feature is available in Lightning only.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Enable Unread/Read on Compact Case
                Feed</samp>

            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">
              <p>To turn on this
                feature, contact Salesforce. </p>
              <p style="margin-bottom:0;">Displays the title of unread feed items in bold. After any support rep clicks a
                feed item, the title is displayed in a regular font. Feed items that are liked,
                bookmarked, edited, or commented on are marked as read. It usually takes 2–3 days
                for changes to appear on the Case feed. This feature is available in Lightning
                only.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Enable Web-to-Case</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">Make sure Web-to-Case is configured in Setup. Then, in the Quick Find box, enter
              <kbd>Web-to-Case</kbd>, and assign an available template as the Default
              Response Template to use Lightning templates with
              Web-to-Case.
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 ">
              <samp class="parmname">Enable Case Auto-Response Rules</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">From Setup, in the Quick Find box, enter <kbd>Case Auto-Response Rules
              </kbd>. Assign one of the available Lightning email templates to your rule, then
              click Save to enable Lightning email templates with Case Auto-Response
              Rules.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e106 "><samp class="parmname">Hide the case comment Make Public checkbox for Community
                users</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22283e109 ">For Community users, remove the Make Public option on case comments. Case
              comments published by Community users are always public and can't be made
              private.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Starting with Spring ’12, the Self-Service portal isn’t available for new Salesforce orgs. Existing orgs continue to have access to the Self-Service portal.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note To send survey emails, verify the sender email domain. If you don't verify the domain, the emails aren't sent.