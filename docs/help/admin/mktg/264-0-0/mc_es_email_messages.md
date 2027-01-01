---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1aa22698917ce6cf53af1a74cfbffe598dd774bfbe2a844c926e5bc78db344e1
title: User-Initiated Email Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_email_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_email_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ab2a79a17a96a949ae81bcc1fbfddd1d24c285f04473046959de115c5b5c83f
description: Use Email Studio email message interactions, also referred to as send definitions, to determine how an email send occurs.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# User-Initiated Email Messages

Use Email Studio email message interactions, also referred to as send definitions, to determine how an email send occurs.

A user-defined email message interaction occurs when you manually start the send, while a triggered message interaction occurs in response to an action or API call. When you define an email message interaction, specify the name, external key, and description of the message interaction to identify and describe the message in the application and in API calls. The email message interaction allows you to specify whether to send the message in Multi-part MIME format.

## Send Classifications

Send classifications allow users to save the details of an email send and use them for multiple sends. Create a send classification before including it in the interaction. Then, specify the send classification to use when you create an email message interaction. You can override the sender profile and the delivery profile for the send classification that you choose.

## Send Logging

If you use data extensions, you can enable send logging when you create the email message interaction. Send logging captures email variable values for each send in a data extension. That data extension retains this data for a specific for a specified definition. In addition to selecting Send Logging in the interaction, create a send logging data extension and update the data extension with AMPscript in the email message content.

## Audience

Indicate the audience that receives your message when you create an email message interaction:

- Any number of lists or groups. An audience that contains lists and groups cannot contain data extensions, filters, or Salesforce items.
- Exactly one data extension
- Exactly one filter
- Any number of Salesforce reports or Salesforce campaigns, if you integrate your account with another Salesforce Cloud.

Select subscribers to exclude from the audience. If your audience contains lists, groups, data extensions, or filters, your exclusion can contain any number of lists, groups, and data extensions. The exclusion can also include a domain exclusion list, which is a data extension that contains a list of email domains. By selecting your domain exclusion list, the system excludes any email addresses that use that domain.

If your audience contains Salesforce reports or campaigns, then your exclusions can contain only Salesforce reports or campaigns.

You can exclude subscribers using a script. Create criteria to exclude subscribers in your audience who meet that criteria from the send.

Triggered email interactions and user-initiated email message interactions sent to data extensions use the List Detective feature to prevent sending to email addresses that can damage your deliverability.

You can choose to deduplicate the send by email address. If you select this option, the message interaction sends only one email to an email address, regardless of how many times that address appears in your audience. If you do not select this option, the interaction sends to all email addresses in the audience, even if they appear more than once.

## Test Audience

Use the same tools available in the Audience section in the Test Audience section. The test audience includes the test list that receives the message when you click Test Send. This feature lets you test message interactions without editing them.

## Message Properties

Specify CC email addresses and BCC email addresses for the email.

- Email addresses you enter as CC email addresses are visible to all recipients of the email.
- Email addresses that you enter as BCC email addresses are invisible to recipients of the email.

## User Tracking

When you create the email message interaction, decide whether to track the email links and whether to suppress the send from reports.

## Create a User-Initiated Email Interaction

In Email Studio, create a user-initiated email message interaction to send to a user-initiated subscriber list or data extension.

Before you begin, create the email message content and the send classification first.

1. Click **Interactions**.
2. Click **User-Initiated Emails**.
3. Click **Create**.
4. Complete **Properties**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14177e211">Property</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14177e214">Description</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14177e217">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e211 ">Name</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e214 ">Name or title of this email message interaction</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e217 ">Use this name to identify the message in the application. Subscribers can’t see the
                      name.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e211 ">External Key</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e214 ">Name or title of this email message interaction</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e217 ">Use this value to identify the message when using the API.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e211 ">Description</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e214 ">A brief explanation of the email's content or purpose</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e217 ">Use this description to further identify the message within the application.
                      Subscribers can’t see the description.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e211 ">Message</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e214 ">Email sent by this interaction</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e217 ">
                      <p style="margin-bottom:0;">Classic emails, Content Builder emails, and shared Content Builder emails can be used
                        in User-Initiated Email Interactions.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e211 ">Subject</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e214 ">
                      <p>Subject line of the email message sent by this interaction</p>
                      <p style="margin-bottom:0;">If
                        personalization is used, brackets [ ] are removed from the Subject Prefix.</p>
                    </td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e217 ">
                      <ul>
                        <li>To select a personalization string, click <strong class="uicontrol">Insert</strong>.</li>

                        <li>To view a larger subject text field when adding large amounts of AMPscript to create
                          a dynamic subject line, click <strong class="uicontrol">Expand</strong>. </li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e211 ">Preheader</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e214 ">Text displayed after the subject line when an email is previewed</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e217 ">To view a larger subject text field when adding large amounts of AMPscript to create
                      a dynamic subject line, click <strong class="uicontrol">Expand</strong>.</td>

                  </tr>
                </tbody>
              </table>
5. If you have Inbox Tools, you see Seed Lists. To run Inbox Detective on your user-initiated send, select **Send to Deliverability Seed List**. You can send to a seed list with every user-initiated send or choose the interval you want to send to a seed list.
6. Complete **Send Management**.
    
      
    | Property | Description | Notes |
    | --- | --- | --- |
    | Send Classification | Sets a send classification to use for this interaction |   |
    | Override Sender Profile | Determines whether the interaction uses a different sender profile than indicated in the send classification. | If selected, select an override sender profile to use. |
    | Override Delivery Profile | Determines whether the interaction uses a different delivery profile than indicated in the send classification. | If selected, select an override delivery profile to use. |
7. Click **Edit Recipients**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14177e440">Property</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14177e443">Description</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14177e446">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e440 ">Select Recipients</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e443 ">The lists, groups, data extensions, or filter to receive the email message sent with
                      this interaction.</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e446 ">
                      <p>If your account is integrated with Salesforce, you can also choose a Salesforce
                        report or campaign. For Salesforce campaigns, you can filter based on member
                        status.</p>
                      <p>If you chose a Salesforce object as the target for your send, don’t choose
                        a suppression list for your send. Instead, use a Salesforce object as an exclusion
                        object.</p>
                      <p>Your user must be mapped to a Salesforce user to use this
                        functionality.</p>
                      <p style="margin-bottom:0;">Select lists, groups, audience, data extensions, or data filter and
                        add them to the targeted list.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e440 ">Exclusion Script</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e443 ">The lists, groups, or data extensions that are excluded from the send.</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e446 ">Subscribers that appear in both the Target Audience field and the Excluded Audience
                      field are EXCLUDED from the send.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e440 ">De-Duplicate by Email Address</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e443 ">Determines whether the interaction prevents multiple messages from this interaction
                      from being sent to the same email address.</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e446 ">To display this option, click <strong class="uicontrol">+</strong>.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e440 ">Audience Exclusion Script</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e443 ">Determines whether subscribers are excluded from the send based on script
                      logic.</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e446 ">If selected, provide the exclusion AMPscript.</td>

                  </tr>
                </tbody>
              </table>
8. Click **Edit Test Audience**.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14177e545">Property</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14177e548">Description</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14177e551">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e545 ">Select Recipients</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e548 ">The lists, groups, data extensions, or filter to receive the email message sent with
                      this interaction.</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e551 ">
                      <p>If your account is integrated with Salesforce, you can also choose a Sales Cloud
                        report or campaign. For Salesforce campaigns, you can filter based on member
                        status.</p>
                      <p>If you chose a Salesforce object as the target for your send, don’t choose
                        a suppression list for your send. Instead, use a Salesforce object as an exclusion
                        object.</p>
                      <p>Your user must be mapped to a Salesforce user to use this
                        functionality.</p>
                      <p style="margin-bottom:0;">Select lists, groups, audience, data extensions, or data filter and
                        add them to the targeted list.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e545 ">Exclusion Script</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e548 ">The lists, groups, or data extensions that are excluded from the send.</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e551 ">Subscribers that appear in both the Target Audience field and the Excluded Audience
                      field are excluded from the send</td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e545 ">De-Duplicate by Email Address</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e548 ">Determines whether the interaction prevents multiple messages from this interaction
                      from being sent to the same email address.</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e551 ">
                      <p>To display this option, click <strong class="uicontrol">+</strong>.</p>
                      <p style="margin-bottom:0;">If your account has
                        SubscriberKey functionality enabled, this option de-duplicates by SubscriberKey instead
                        of email address.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e545 ">Audience Exclusion Script</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e548 ">Determines whether subscribers are excluded from the send based on script
                      logic.</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e551 ">If selected, you must provide the exclusion AMPscript.</td>

                  </tr>
                </tbody>
              </table>
9. Complete Message Properties.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14177e653">Property</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14177e656">Description</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14177e659">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e653 ">CC Email Addresses</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e656 ">Sends a copy of the email to the addresses entered in this field.</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e659 ">
                      <p style="margin-bottom:0;">Email addresses in this field are visible to all recipients of the email. </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e653 ">BCC Email Addresses</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e656 ">Sends a copy of the email to the addresses entered in this field.</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e659 ">
                      <p style="margin-bottom:0;">Email addresses in this field aren’t visible to recipients of the email. </p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e653 ">Multi-part MIME</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e656 ">Determines whether the system sends the message using multi-part MIME.</td>

                    <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d14177e659 ">Multi-part MIME provides an HTML version of the message content to inboxes that can
                      display it and a text-only version to inboxes that can’t render HTML.</td>

                  </tr>
                </tbody>
              </table>
10. Complete the information in the User Tracking section.
    
      
    | Property | Description | Notes |
    | --- | --- | --- |
    | Track all links found within this email | Determines whether the system collects tracking information on links in this email. | If selected, the system collects tracking on all links. |
    | Suppress this Send from Reports | Determines whether sends with this interaction are included in reports. | If selected, sends from this interaction are excluded from reports. |
    | Tracking Destination | Select the Tracking Destination folder. | If you select a predefined folder, the job is shown in that folder at the time of send. |
11. Save the message.

#### See Also

- [Data Extension: RowCount](https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-data-extension/mc-ampscript-reference-data-extension-row-count.html)

## Send a User-Initiated Email Interaction

Send to the specified recipients included in the Email Studio user-initiated email.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note Contact your account executive to enable this function for your account.

1. Click **Interactions**.
2. Click **Messages**.
3. Click **Email**.
4. Click **User-Initiated**.
5. Select the user-initiated email to send.
6. Click **Send**.
7. Select when to send the email:
    
    - Start immediately, run one time
    - Start on the following date and time, run one time. Choose the date and time to schedule the send.
8. Review the additional information about the send. The user-initiated send contains this information, so edit the user-initiated email itself to modify it. If your account includes the Inbox Tools package, a Seed Lists section appears. To run Inbox Detective on a user-initiated send, select **Send to Deliverability Seed List**.
9. Click **Send**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note Sends using the same email and recipients as a previous send prompt a duplicate send warning unless the user-initiated email send occurs via API call.

#### See Also

- [Time Zone User Preferences](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_timezone.htm&language=en_US)

## Send a User-Initiated Email Interaction Via Test Send

Learn to send a user-initiated email interaction via test send in Email Studio.

1. Click **Interactions**.
2. Click **Messages** | **Email** | **User-Initiated**.
3. Select a user-initiated email to send.
4. Click **Test Send**.
5. Enter the email address that you want to receive all test sends in the Test Email Address field. You receive a single email per recipient selected for that user-initiated email send. For example, if the test sent includes 50 subscribers, the test email addresses receive 50 emails.
6. Enter any prefix you want to append to the subject line of the send in the Subject Prefix field. Include AMPscript in this field, if necessary.
7. Click **Test Send**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note Test Send is removed from send definitions updated in Automation Studio.