---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8248eab90a2afc95266e8e87a03c1c3e76583f372c5025cf05fc5fee3d6d55b3
title: Key SMS Data Model Objects for Unified Reporting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_unified_reporting_key_dmo_fields_sms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting_key_dmo_fields_sms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 047b81922f0f9ae76a46d4159966137c6465829209d8257a22bd233d03c3fe81
description: In the unified reporting system for Marketing Cloud Engagement+, there are three data model objects (DMOs) that contain helpful data for creating reports related to SMS messaging. These DMOs contain information about your send definitions, engagement data, and message content.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Key SMS Data Model Objects for Unified Reporting

In the unified reporting system for Marketing Cloud Engagement+, there are three data model objects (DMOs) that contain helpful data for creating reports related to SMS messaging. These DMOs contain information about your send definitions, engagement data, and message content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions</td></tr></tbody></table>

These DMOs contain information that’s useful for creating reports that focus on SMS sends:

- **Bulk Message**: Contains metadata about your messages, such as the campaign ID and send method. The data applies to SMS messages that you send from MobileStudio, Automation Studio, and Journey Builder in Marketing Cloud Engagement. It also contains information about API-triggered SMS messages.
- **Digital Content**: Contains metadata about the SMS send.
- **Message Engagement**: Contains send and engagement data related to SMS messages.

## Bulk Message

The Bulk Message DMO contains metadata related to an SMS send, based on the send definition in Marketing Cloud Engagement.

This table lists the fields in the Bulk Message DMO that you’re likely to use when creating SMS-related reports in the unified reporting system.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54237e108">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54237e111">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e108 "><strong>Campaign ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e111 ">The ID of the campaign in <span>Marketing Cloud Next</span> that sent the message. This
              ID isn’t the same as a campaign ID from <span>Marketing Cloud Engagement</span>.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e108 "><strong>Data Source ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e111 ">The <span>Marketing Cloud Engagement</span> enterprise ID (EID) that the data came
              from.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e108 "><strong>Data Source Object ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e111 ">The ID of the <span>Marketing Cloud Engagement</span> data stream that the data came
              from.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e108 "><strong>Engagement Channel ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e111 ">The messaging channel that was used to send the message. For SMS messages, the value
              of this field is <code>SMS</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e108 "><strong>ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e111 ">
              <p>The job ID for the SMS send.</p>
              <p style="margin-bottom:0;">For journey sends, this value contains the ID of the journey activity that sent the
                message.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e108 "><strong>Name</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e111 ">
              <p>The name of the send definition used to send the SMS message. </p>
              <p style="margin-bottom:0;">For journey sends, this value contains the name of the journey activity that sent the
                message.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e108 "><strong>Send Method Type</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e111 ">
              <p>The mechanism used to send the SMS message. Possible values are:</p>
              <ul>
                <li><code>Journey</code></li>

                <li><code>API Triggered</code></li>

                <li><code>Automation Studio</code></li>

                <li><code>User Initiated</code></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Digital Content

The Digital Content DMO contains information about the content that’s associated with your message sends.

This table lists the fields in the Digital Content DMO that you’re likely to use when you use the unified reporting system to create reports related to SMS messaging.

 
| Field Label | Description |
| --- | --- |
| **Data Source** | A reference ID for the source of records identified by an external record ID. |
| **Data Source Object** | The ID of the data source that the object came from. |
| **Id** | The message ID in Marketing Cloud Engagement. This ID is different from the asset ID. |
| **Name** | The name of the asset in Content Builder. |

## Message Engagement

The Message Engagement Data Model Object (DMO) contains information about the sending, delivery, and engagement of SMS messages sent from your account.

This table lists the fields in the Message Engagement DMO that you’re likely to use when you use the unified reporting system to create reports related to SMS messaging. For a complete list of fields, API names, and data types for this DMO, see _Data 360 DMO and Mapping Guide_: [Message Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-message-engagement-dmo.html).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54237e352">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54237e355">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Bulk Message ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">A job ID for the SMS send. Use this field to join to BulkMessageDMO.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Contact Point ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">A reference ID that’s associated with the recipient’s phone number.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Conversation ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">
              <p style="margin-bottom:0;">A unique identifier that correlates mobile originated (MO) and mobile terminated (MT)
                messages as a single conversation.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Country ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">An ID associated with the recipient’s country.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Data Source ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The ID of the data source that’s associated with the SMS send.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Data Source Object ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The ID of the data source object that produced the SMS send.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Device Type</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">Indicates whether the recipient viewed the message on a mobile device or on a
              computer.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Engagement Action Reason Text</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">A description of the reason that an SMS error occurred.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Engagement Channel Action</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">
              <p>The type of engagement event that occurred. Possible values are:</p>
              <ul>
                <li><code>CLICK</code>—The recipient clicked a link in the message.</li>

                <li><code>DELIVERED</code>—The message was delivered to the recipient’s device.</li>

                <li><code>HELP</code>—The recipient responded with the HELP keyword.</li>

                <li><code>SUBSCRIBE</code>—The recipient responded with the opt-in keyword.</li>

                <li><code>UNDELIVERED</code>—The message couldn’t be delivered to the recipient’s
                  device.</li>

                <li><code>UNKNOWN_KEYWORD</code>—The recipient responded with an unknown keyword.</li>

                <li><code>UNSUBSCRIBE</code>—The recipient responded with the STOP keyword.</li>

              </ul>
              <p>If your account used <span>Data 360</span> with the <span>Marketing Cloud Engagement</span> channel bundles before the Winter ’26 release, the possible values for this field
                are:</p>
              <ul>
                <li><code>Delivered</code>—The message was delivered to the recipient’s device.</li>

                <li><code>Sent</code>—The message has been sent but hasn’t been delivered to the
                  recipient’s device.</li>

                <li><code>Opt In</code>—The recipient responded with the opt-in keyword.</li>

                <li><code>Opt Out</code>—The recipient responded with the STOP keyword.</li>

                <li><code>Undelivered</code>—The message couldn’t be delivered to the recipient’s
                  device.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Engagement Channel Type ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">
              <p style="margin-bottom:0;">A reference ID to the type of engagement channel. For the SMS channel, the value of this
                field is <code>SMS</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Engagement Date Time</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The date and time when the engagement event occurred.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Engagement Event Direction ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">
              <p>Indicates where the event originated. Possible values:</p>
              <ul>
                <li><code>MO</code>—Mobile Originated (sent from a device to Marketing Cloud).</li>

                <li><code>MT</code>—Mobile Terminated (sent from Marketing Cloud to a device).</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The unique ID of the engagement event.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Individual ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The ID of the unified individual that the message was sent to.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Internal Organization ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The ID of the business unit or other internal organization that owns the business
              account. This ID can also refer to a <span>Marketing Cloud Engagement</span> member ID (MID).</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Is Test Send</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">
              <p>Indicates whether the SMS send was tagged as a test send. Possible values are
                <code>true</code> and <code>false</code>.
              </p>
              <p style="margin-bottom:0;">If your account used <span>Data 360</span> with the <span>Marketing Cloud Engagement</span> channel bundles before the Winter ’26 release, this field has a value of
                <code>0</code> (false) or <code>1</code> (true).
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Keyword Text</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The keyword associated with the SMS message.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Link URL</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The shortened link URL that was sent in the message.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Marketing Journey Activity ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The ID of the journey activity that sent the message. Use this value to join to
              Journey Builder DMOs.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Marketing Batch Number</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The batch ID for the SMS send.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Message Recipient Send Status</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">
              <p>Indicates whether the message has been sent. Possible value: <code>SENT</code>.</p>
              <p style="margin-bottom:0;">If your account used <span>Data 360</span> with the <span>Marketing Cloud Engagement</span> channel bundles before the Winter ’26 release, the possible value is
                <code>Sent</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Message Segment Number</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The number of message parts in a multipart SMS message. The first message part is
              <code>0</code>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Message Text</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The text in the message body.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Messaging Error Code</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">A status code that indicates the reason for a message not being delivered. This field
              is only provided for messages where the value of the <strong>Engagement Channel Action ID</strong>
              field is <code>NOT_SENT</code> or <code>UNDELIVERED</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Mobile Messaging Tracking ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">A unique ID that can be used to troubleshoot delivery issues for individual
              messages.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Original URL</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The URL included in the message, before rendering AMPscript values.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Resolved URL</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The actual URL of the link in the message.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Sender Code</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The short code or long code that was used to send the message. This field isn’t
              populated for inbound (Mobile Originated or MO) messages.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Sender Display Name</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The sender name that was used to send the message.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>Send Time Phone Number</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The recipient’s phone number.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>SMS Communication Class</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">
              <p>The type of SMS message that was sent. Possible values:</p>
              <ul>
                <li><code>Other</code></li>

                <li><code>SMS</code></li>

                <li><code>MMS text</code></li>

                <li><code>MMS with Media</code></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>SMS Standard Status</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">A code that indicates the status of the SMS message. See <em>Salesforce Developers</em>:
              <a href="https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/sms-status-codes.html" target="_blank">SMS Status Codes</a>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>SMS Tracking ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">A unique ID for tracking the delivery status of a message.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e352 "><strong>User Agent Text</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54237e355 ">The user agent of a device that generated a <code>CLICK</code> event.</td>

          </tr>
        </tbody>
      </table>