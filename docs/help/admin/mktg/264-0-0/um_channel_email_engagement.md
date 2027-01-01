---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e080e24d55d0e7f31fcfcb8b17ce93dde9e9b7339d0177747eadba91721e616
title: Email Engagement Data in Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_engagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_engagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9d45169c4b2c20a7067ce7f8b5c1a5384cd9612df9a9a0e6ea33fe4028d8b5b
description: Unified Messaging captures email engagement data in two data model objects (DMOs) in Data 360. Every send or interaction with your email messaging activities generates this information. You can use these fields to segment audiences or populate reports on your messaging activities.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Email Engagement Data in Unified Messaging

Unified Messaging captures email engagement data in two data model objects (DMOs) in Data 360. Every send or interaction with your email messaging activities generates this information. You can use these fields to segment audiences or populate reports on your messaging activities.

## EmailEngagement DMO

This DMO contains information on these email engagement event types.

- SendStatus—the final status of a message’s delivery attempt to each recipient
- Bounce—a sent email message couldn’t be delivered to an inbox
- Open—an email message is opened
- Click—a link in an email message is clicked
- Unsubscribe—a recipient opts out of further messaging as a result of a send
- Complaint—a recipient registers a complaint about a message with their service provider
- Reply - recipient replies to an email message
- Reply\_conversation - recipient replies to an email message in active two way conversation

## Common Fields for All Event Types

All send types include this information.

 
| Fields | Description |
| --- | --- |
| EventID | A unique identifier for the specific event |
| EventType | The type of event that occurred |
| EventDateTime | A timestamp indicating when the event occurred |
| IndividualID | A unique individual associated with the event |
| ContactPointEmailAddress | The recipient email address used in the send |
| ContactPointID | An identifier of the contact point record that was used for the send |
| BulkEmailMessageID | A unique identifier for the send entity associated with the engagement event. Each BulkEmailMessage in Data 360 is associated with a ListEmail object. Context information about a Flow Send Email action is captured to a unique ListEmail object when the Flow is activated. |
| RecipientMessageID | An identifier for the unique instance of a send to a specific recipient |
| Component\_Id | An identifier for the related email component within a dynamic content block. This value contains the clicked link. |
| Personalization\_Content\_ID | An identifier for the related personalization decision. This value contains the link used by the personalization service to determine the content displayed as dynamic content. |
| MessagePurposeText | The purpose of the email message. This value is transactional or promotional. |
| FromName | The sender display name from the original send. |
| FromAddress | The sender address from the original send. |

## Event-Specific Fields

Some fields in the EmailEngagement DMO are specific to only certain event types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d34167e244">EventType</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d34167e247">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d34167e250">Description</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d34167e253">Values</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="EventType" class="slds-cell-wrap" rowspan="4" style="text-align:left;vertical-align:top;" headers="d34167e244 ">Bounce</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e247 ">BounceType</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e250 ">The type of bounce the email message experienced</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e253 ">
              <ul>
                <li>BLOCK</li>

                <li>HARD</li>

                <li>NONE</li>

                <li>SOFT</li>

                <li>TECHNICAL</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e247 ">BounceReason</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e250 ">Text that describes why the email couldn’t be delivered</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e253 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e247 ">BounceSubCategory</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e250 ">A more specific reason the email couldn’t be delivered, derived from the SMTP
              response</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e253 ">
              <ul>
                <li>ADDRESSERROR</li>

                <li>AUTHENTICATION</li>

                <li>BADDOMAIN</li>

                <li>BLACKLIST</li>

                <li>CLOSEDACCOUNT</li>

                <li>CONTENTBLOCK</li>

                <li>DATAFORMATERROR</li>

                <li>EXCESSTRAFFIC</li>

                <li>GREYLIST</li>

                <li>INACTIVEORDISABLEDACCOUNT</li>

                <li>ISPBLOCK</li>

                <li>LISTMANAGEMENT</li>

                <li>MAILBOXFULL</li>

                <li>NETWORKERROR</li>

                <li>OPENRELAY</li>

                <li>OTHER</li>

                <li>OTHER1000LEVEL</li>

                <li>OTHER2000LEVEL</li>

                <li>OTHER3000LEVEL</li>

                <li>OTHER4000LEVEL</li>

                <li>OTHERRECEIVERERROR</li>

                <li>SECURITYVIOLATIONORVIRUS</li>

                <li>SERVERTOOBUSY</li>

                <li>SPAMCOMPLAINT</li>

                <li>UNKNOWNUSER</li>

                <li>URLBLOCK</li>

                <li>USERINITIATEDACTION</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e247 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e250 ">&nbsp;</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e253 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="EventType" class="slds-cell-wrap" rowspan="4" style="text-align:left;vertical-align:top;" headers="d34167e244 ">Click</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e247 ">LinkURL</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e250 ">The URL that was clicked, not including tracking parameters</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e253 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e247 ">RecipientIP</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e250 ">The IP address of the recipient that clicked the link</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e253 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e247 ">ResolvedURL</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e250 ">The URL that was clicked, including tracking parameters</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e253 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e247 ">UserAgent</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e250 ">Information about the device, operating system, browser, and mail client used
              when the message was clicked. This information is provided by the client's web
              browser. Salesforce doesn’t guarantee the accuracy or completeness of this data. Use
              as reference only.</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e253 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="EventType" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d34167e244 ">Open</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e247 ">RecipientIP</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e250 ">The IP address of the recipient that opened the message</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e253 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e247 ">UserAgent</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e250 ">Information about the device, operating system, browser, and mail client used
              when the message was opened. This information is provided by the client's browser.
              Salesforce doesn’t guarantee the accuracy or completeness of this data. Use as
              reference only.</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e253 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="EventType" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d34167e244 ">SendStatus</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e247 ">SendStatus</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e250 ">The status of the delivery attempt for a message to a specific recipient. We
              generate one SendStatus event result per recipient attempted for each send.</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e253 ">
              <ul>
                <li>SENT</li>

                <li>NOT_SENT</li>

                <li>TEST_SENT</li>

                <li>TEST_NOT_SENT</li>

                <li>CC_SENT</li>

                <li>CC_NOT_SENT</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e247 ">NotSentReason</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e250 ">The reason that the send didn’t occur.</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e253 ">
              <ul>
                <li>BEST_CONSENTED_GRPC_ERROR</li>

                <li>CC_PRIMARY_RECIPIENT_FAILED</li>

                <li>CONSENT_GENERIC_ERROR</li>

                <li>CONSENT_NOT_GIVEN</li>

                <li>CONSENT_SERVICE_ERROR</li>

                <li>CONSENT_SERVICE_RETRYABLE_ERROR</li>

                <li>CONSENT_SERVICE_CONNECTIVITY_ERROR</li>

                <li>ENTITLEMENT_EXCEEDED</li>

                <li>ERROR_RETRIEVING_DATA_GRAPH_BLOB</li>

                <li>INVALID_FROM_EMAIL_ADDRESS</li>

                <li>INVALID_NUMBER_OF_DATA_GRAPHS</li>

                <li>INVALID_ORG_ADDRESS</li>

                <li>INVALID_RECIPIENT_DATA_TYPE</li>

                <li>MISSING_CSCT_ID</li>

                <li>MISSING_FIELD_IN_DATA_GRAPH</li>

                <li>MISSING_PROFILE_ID</li>

                <li>MISSING_TO_ADDRESS</li>

                <li>NO_PREFERENCE_CENTER_PERM</li>

                <li>NO_PROFILE_ATTRIBUTES_FOUND</li>

                <li>RENDERING_EXCEPTION</li>

                <li>RECIPIENT_HARD_BOUNCED</li>

                <li>RECIPIENT_HAS_NO_NON-EMPTY_IDENTIFIER_FIELDS</li>

                <li>SEND_STEP_EXCEPTION</li>

                <li>SYNTHETIC_CC_SUPPRESS_INTERNAL_DOMAINS</li>

                <li>TTL_EXPIRED</li>

                <li>UMS_VALIDATION_ERROR</li>

              </ul>
              <p style="margin-bottom:0;">For more information, see <a href="https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_send_validations.htm&amp;release=264.0.0&amp;type=5" title="Unified Messaging automatically performs several validation checks during the email send process. These checks help protect sender reputation, ensure compliance, and reduce the likelihood of sends with rendering errors.">Email Send Validations in Unified Messaging</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="EventType" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e244 ">Unsubscribe</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e247 ">UnsubscribeSource</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e250 ">The location where the unsubscribe request took place</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e253 ">
              <ul>
                <li>Preference Center</li>

                <li>Client Header</li>

                <li>Keyword Reply</li>

                <li>Spam Complaint</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="EventType" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e244 ">Complaint</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e247 ">ComplaintSource</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e250 ">The location where the complaint occurred</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34167e253 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Bounced Messages

A bounced message tells a sender why their email wasn’t delivered, such as network issues or nonexistent addresses. Marketing Cloud Next monitors and manages email bounces to maintain sender reputation.

- Soft Bounces: If the bounce reason indicates a temporary delivery issue and contains a 4xx error, it’s considered a soft bounce. These issues can cause a soft bounce.
    
    - A full or suspended mailbox
    - ISP rate limiting, or the sender’s IP address is on a graylist
    - DNS problems
    - Messages in an unsupported format or exceeding the allowed file size
    
    After a 12-hour period, Marketing Cloud Next retries sending the email.
    
    Some soft bounces are further classified as block bounces and technical bounces.
- Block Bounces: If the bounce reason indicates an authentication failure or policy violation and contains a 4xx error, it’s labeled a block bounce.
    
    An authentication failure occurs when the sender’s identity can’t be verified. For example:
    
    - Failed Sender Policy Framework (SPF) validation
    - Failed DomainKeys Identified Mail (DKIM) signature verification
    - Failed Domain-based Message Authentication, Reporting, and Conformance (DMARC) validation
    
    A policy violation occurs when the sender has been blocked based on behavior, content, or rule violation. For example:
    
    - The sender's IP or domain is on a blocklist, the recipient is explicitly blocking the sender, or the recipient moves the sender's email to the spam folder.
    - ISP filtering flags the sender's content as spam or proactively blocks content based on high complaint rates.
    - Corporate email policies restrict marketing content.
    
    After a 12-hour period, Marketing Cloud Next retries sending the email.
- Technical Bounces: If the bounce reason indicates a network, transport, or application issue and contains a 4xx error, it’s labeled a technical bounce. These issues can cause a technical bounce.
    
    - Network connectivity or routing problems
    - Transport issues, such as an SMTP connection failure or timeout
    - DNS resolution errors or timeouts, protocol command errors or mismatches, or message expiration after the maximum number of retry attempts
    - Authentication errors based on TLS or certificates
    
    After a 12-hour period, Marketing Cloud Next retries sending the email.
- Hard Bounces: If the bounce reason indicates a permanent delivery issue, it’s labeled a hard bounce. These issues can cause a hard bounce.
    
    - Unknown user or a malformed email address
    - Unknown, inactive, or disabled inbox
    - Nonexistent domain or no mail servers
    - Account closed or deactivated by the ISP
    
    Marketing Cloud Next doesn’t attempt to resend the email.

## NotSentReason Values

This table lists the possible values for the NotSentReason field, and the steps that you can take to resolve each issue.

The NotSentReason field in DLO maps to the Engagement Action Reason field of the Email Engagement DMO. To identify recent reasons, open that object in the Data Explorer. If the field doesn't appear, click **Edit Columns** to add it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d34167e797">Value</th>
        <th class="slds-cell-wrap" scope="col" id="d34167e800">Resolution</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Value" headers="d34167e797">
          <p>Message didn't send because internal error occurred while trying to send message</p>
        </td>
        <td class="slds-cell-wrap" data-label="Resolution" headers="d34167e800">Try again later.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Value" headers="d34167e797">
          <p>Can't verify recipient consent</p>
        </td>
        <td class="slds-cell-wrap" data-label="Resolution" headers="d34167e800">
          <p>Make sure the recipient provided consent to receive your email messages and try
            again.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Value" headers="d34167e797">
          <p>Tried to send promotional email to recipient without opt-in</p>
        </td>
        <td class="slds-cell-wrap" data-label="Resolution" headers="d34167e800">
          <p>Try the send again after the recipient provides opt-in consent.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Value" headers="d34167e797">
          <p>Reached or exceeded sending allowance</p>
        </td>
        <td class="slds-cell-wrap" data-label="Resolution" headers="d34167e800">
          <p>Work with your Salesforce account executive to purchase more entitlements and try the
            send again.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Value" headers="d34167e797">
          <p>Data graph doesn't contain valid personalization information</p>
        </td>
        <td class="slds-cell-wrap" data-label="Resolution" headers="d34167e800">Review your data and try again.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Value" headers="d34167e797">
          <p>From address not authorized to send email </p>
        </td>
        <td class="slds-cell-wrap" data-label="Resolution" headers="d34167e800">
          <p>Make sure the From address is valid, then try the send again.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Value" headers="d34167e797">Invalid number of data graphs</td>
        <td class="slds-cell-wrap" data-label="Resolution" headers="d34167e800">Review the data graphs and try again.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Value" headers="d34167e797">
          <p>Message was missing a recipient email address.</p>
        </td>
        <td class="slds-cell-wrap" data-label="Resolution" headers="d34167e800">Add at least one recipient email address to your send and try again.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Value" headers="d34167e797">
          <p>Message wasn't sent because it included an unsupported preference center merge
            field</p>
        </td>
        <td class="slds-cell-wrap" data-label="Resolution" headers="d34167e800">We can't send a message with an unsupported preference center merge field. Review
          the merge field and try again.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Value" headers="d34167e797">
          <p>Can't retrieve profile attributes</p>
        </td>
        <td class="slds-cell-wrap" data-label="Resolution" headers="d34167e800">We can't retrieve profile attributes for this send.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Value" headers="d34167e797">
          <p>Recipient address returned hard bounce in previous send attempt</p>
        </td>
        <td class="slds-cell-wrap" data-label="Resolution" headers="d34167e800">
          <p>Removed address from send and try again</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Value" headers="d34167e797">
          <p>Failed to render because of syntax errors</p>
        </td>
        <td class="slds-cell-wrap" data-label="Resolution" headers="d34167e800">
          <p>Make sure you’re using a valid message, then try the send again.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Value" headers="d34167e797">Message wasn't sent because the time-to-live (TTL) value was exceeded </td>
        <td class="slds-cell-wrap" data-label="Resolution" headers="d34167e800">
          <p>Try again later.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Value" headers="d34167e797">
          <p>Sending failed for primary recipient, skipping CC addresses</p>
        </td>
        <td class="slds-cell-wrap" data-label="Resolution" headers="d34167e800">
          <p>Resolve the primary recipient send issue and try again.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Value" headers="d34167e797">
          <p>Synthetic CC enabled. Skipping CC send for internal CC addresses</p>
        </td>
        <td class="slds-cell-wrap" data-label="Resolution" headers="d34167e800">
          <p>Remove internal addresses from CC, or turn off synthetic CC for this send.</p>
        </td>
      </tr>
    </tbody></table>

## BulkEmailMessage DMO

This DMO contains contextual information on the send itself.

 
| Field | Description |
| --- | --- |
| BulkEmailMessageID | A unique identifier for the send entity associated with the engagement event |
| SendName | A user-provided name associated with the send, as indicated by the Send Email action’s Label in Flow |
| FromName | From name associated with the send |
| FromAddress | From address associated with the send |
| MessagePurpose | Purpose of email message |
| Subject | String contained in email subject line |
| ManagedContentID | A unique identifier for the email content used for the send |
| MarketSegmentID | The unique identifier of the target segment associated with the email send |
| FlowElementRunID | A unique identifier for the specific run of the flow that sent the email message |
| CampaignID | Unique identifier for campaign associated with the send |

## Sample Use Case

After the events take place, you can use the data captured to create segments for use in sending targeted messages. For example, you can create a segment of unified individuals based on who clicked links from your messages at least three times in the past month. Segment on the EventDateTime value associated with the Open event types, and then collect the IndividualID values to determine who receives further messages.