---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21ec5664a36fcc3f9ece648ce0e862e1dbdd0577a39a1af7b4a8890279085bd9
title: Key Email Data Model Objects for Unified Reporting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_unified_reporting_key_dmo_fields_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_unified_reporting_key_dmo_fields_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6434bb9aca2defb94bc99884321f1165f2e1dec08a285dc6320c28d7acd57466
description: In the unified reporting system for Marketing Cloud Engagement+, there are three data model objects (DMOs) that contain helpful data for creating email-related reports. These DMOs contain information about your email send definitions, engagement data, and message content data.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Key Email Data Model Objects for Unified Reporting

In the unified reporting system for Marketing Cloud Engagement+, there are three data model objects (DMOs) that contain helpful data for creating email-related reports. These DMOs contain information about your email send definitions, engagement data, and message content data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions</td></tr></tbody></table>

These DMOs contain information that’s useful for creating email reports:

- **Bulk Email Message**: Contains metadata about your messages, such as the campaign ID, subject line, and sender name and address. The data applies to emails that you send from Email Studio, Automation Studio, and Journey Builder. This DMO also contains data related to API-triggered emails.
- **Digital Content**: Contains information about the content of each email.
- **Email Engagement**: Contains send and engagement data related to email sends.

## Bulk Email Message

The Bulk Email Message DMO contains metadata related to an email send, based on the email send definition in Engagement.

This table lists the fields in the Bulk Email Message DMO that you’re likely to use when creating email-related reports in the unified reporting system.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36657e105">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36657e108">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e105 "><strong>Campaign</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e108 ">The ID of the campaign in <span>Marketing Cloud Next</span> that sent the bulk send. This
              ID isn’t the same as a campaign ID from <span>Marketing Cloud Engagement</span>.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e105 "><strong>Data Source ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e108 ">The ID of the <span>Engagement</span> enterprise ID (EID) that the data came
              from.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e105 "><strong>Data Source Object ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e108 ">The ID of the <span>Engagement</span> data stream that the data came from.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e105 "><strong>Email PreHeader</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e108 ">The text that appears after the subject line in an email preview.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e105 "><strong>From Address</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e108 ">
              <p style="margin-bottom:0;">The sender address for the email.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e105 "><strong>From Name</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e108 ">The display name for the sender of the email.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e105 "><strong>Message Purpose</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e108 ">The send classification of the send. Possible values are <code>Promotional</code>
              and <code>Transactional</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e105 "><strong>Name</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e108 ">
              <p>The name of the send definition used to send the email. </p>
              <p style="margin-bottom:0;">For journey sends, this value contains the name of the journey activity that sent the
                message.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e105 "><strong>Send Method Type</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e108 ">The type of message sent. Possible values are <code>Triggered</code> and
              <code>Standard</code>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e105 "><strong>Subject</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e108 ">The subject line of the email.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e105 "><strong>Suppress From Reports</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e108 ">A flag to indicate whether the user enabled the “Suppress from send report” option for
              the email send.</td>

          </tr>
        </tbody>
      </table>

## Digital Content

The Digital Content DMO contains information about the content that’s associated with your message sends.

This table lists the fields in the Digital Content DMO that you’re likely to use when creating email-related reports in the unified reporting system.

 
| Field Label | Description |
| --- | --- |
| **Data Source** | A reference ID for the source of records identified by an external record ID. |
| **Data Source Object** | The ID of the data source that the object came from. |
| **Id** | The message ID in Engagement. This ID is different from the asset ID. |
| **Name** | The name of the asset in Content Builder. |

## Email Engagement

The Email Engagement data model object (DMO) contains information about the sending, delivery, and engagement of emails sent from your account.

This table lists the fields in the Email Engagement DMO that you’re likely to use when creating email-related reports in the unified reporting system. For a complete list of fields, API names, and data types for this DMO, see _Data 360 DMO and Mapping Guide_: [Email Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-email-engagement-dmo.html).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36657e373">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36657e376">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Bounce Reason Text</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">For bounce events, this field indicates what caused an email to bounce.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Bulk Email Message Batch Number</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">The batch number of the email send.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Bulk Email Message ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">A job ID for the email send. Use this field to join to BulkEmailMessageDMO.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Contact Point ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">A reference ID that’s associated with the recipient’s email address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Country ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">An ID associated with the recipient’s country.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Data Source ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">The ID of the data source that’s associated with the email send.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Data Source Object ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">The ID of the data source object that produced the email send.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Device Type</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">Indicates whether the recipient viewed the message on a mobile device or on a
              computer.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Email Bounce Type</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">
              <p>For bounce events, this field indicates the type of bounce. Possible values are:</p>
              <ul>
                <li><code>BLOCK</code></li>

                <li><code>HARD</code></li>

                <li><code>SOFT</code></li>

                <li><code>TECHNICAL</code></li>

                <li><code>UNKNOWN</code></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Email Domain Name</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">The domain name of the recipient’s email address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Email Recipient Send Status</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">
              <p>The status of an attempt to send an email. Possible values are: </p>
              <ul>
                <li><code>SENT</code></li>

                <li><code>NOT_SENT</code></li>

                <li><code>TEST_SENT</code></li>

                <li><code>TEST_NOT_SENT</code></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Email Sender IP Address</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">The IP address used to send the email.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Engagement Action Reason Text</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">The reason that an email error occurred.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Engagement Channel Action</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">
              <p>The type of engagement event that occurred. Possible values are:</p>
              <ul>
                <li><code>BOUNCE</code></li>

                <li><code>CLICK</code></li>

                <li><code>COMPLAINT</code></li>

                <li><code>CONVERSION</code></li>

                <li><code>OPEN</code></li>

                <li><code>SEND_STATUS</code></li>

                <li><code>UNSUBSCRIBE</code></li>

              </ul>
              <p>If your account used <span>Data 360</span> with the <span>Engagement</span>
                channel bundles before the Winter ’26 release, the possible values for this field are:</p>
              <ul>
                <li><code>Bounce</code></li>

                <li><code>Click</code></li>

                <li><code>Complaint</code></li>

                <li><code>Open</code></li>

                <li><code>Opt Out</code></li>

                <li><code>Send</code></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Engagement Channel Type ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">
              <p>A reference ID to the type of engagement channel. For the email channel, the value of
                this field is <code>EMAIL</code>.</p>
              <p style="margin-bottom:0;">If your account used <span>Data 360</span> with the <span>Engagement</span>
                channel bundles before the Winter ’26 release, the value of this field is
                <code>Email</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Engagement Date Time</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">The date and time when the engagement event occurred.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">The unique ID of the engagement event.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Individual ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">The unified individual ID of the message recipient.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Internal Organization ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">The ID of the business unit or other internal organization that owns the business
              account. This ID can also refer to a <span>Engagement</span> member ID (MID).</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>IP Address</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">The IP address that the engagement event originated from.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Is False Bounce</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">Indicates whether the email was delivered after the server originally sent a bounce
              response.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Is Test Send</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">
              <p>Indicates that the email send was a test. Possible values are <code>true</code> and
                <code>false</code>.
              </p>
              <p style="margin-bottom:0;">If your account used <span>Data 360</span> with the <span>Engagement</span>
                channel bundles before the Winter ’26 release, this field has a value of <code>0</code>
                (false) or <code>1</code> (true).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Marketing Journey Activity ID</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">The ID of the journey activity that sent the email. Use this value to join to Journey
              Builder DMOs.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Link Name</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">For click events, this field contains the clickable text of a link.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Link URL</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">For click events, this field contains the destination URL of a link.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Sendtime Email Address</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">The recipient’s email address.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>User Agent Text</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">The recipient’s reported user agent.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e373 "><strong>Was Received By Email Feature Phone</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d36657e376 ">Indicates whether the recipient’s device is a non-smartphone mobile device.</td>

          </tr>
        </tbody>
      </table>