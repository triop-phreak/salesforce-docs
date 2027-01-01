---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ce213af6dde208395e1a37b2cc8ad72dc0c889a6990611d00cfaf4922a5af83
title: SMS Engagement Data in Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_engagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_engagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52e99d11432093a19df6e507dd4fa6bf6a2207526f288a3498072ab76fd0b583
description: Unified Messaging captures SMS engagement data in a data model object (DMO) in Data 360. Every send or interaction with your SMS messaging activities generates this data. You can use these fields to segment audiences or populate reports on your messaging activities.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# SMS Engagement Data in Unified Messaging

Unified Messaging captures SMS engagement data in a data model object (DMO) in Data 360. Every send or interaction with your SMS messaging activities generates this data. You can use these fields to segment audiences or populate reports on your messaging activities.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

## MessageEngagement DMO

This DMO contains information on eight different SMS engagement event types.

- Sent - SMS message delivered to aggregator
- Not\_Sent - SMS message failed to arrive at aggregator
- Subscribe - recipient opted in to receiving SMS messages
- Unsubscribe - recipient opted out of receiving SMS messages
- Confirmation - confirmation message sent to recipient regarding an opt-in or opt-out request
- Help - recipient sent a message including a request for assistance using a specific help keyword
- Click - recipient clicked a link sent in an SMS message
- Undelivered - aggregator reports an error delivering the SMS message to a mobile number

All send types include this information.

 
| Fields | Description |
| --- | --- |
| EventID | A unique identifier for the specific event |
| CreatedTime | A timestamp indicating when the record was created |
| EventDateTime | A timestamp indicating when the event occurred |
| BulkMessage | A unique identifier for the send entity associated with the event |

Some fields in the MessageEngagement DMO are specific only to certain event types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d32029e194">EventType</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d32029e197">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d32029e200">Description</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d32029e203">Values</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="EventType" class="slds-cell-wrap" rowspan="3" style="text-align:left;vertical-align:top;" headers="d32029e194 ">All Inbound Events</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">RecpientPhoneNumber</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Phone number where message was sent or received</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">SenderID</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Short or long code where message was received</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">Message</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Message text that was received</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="EventType" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d32029e194 ">Subscribe</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">EventType</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Type of event that occurred</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">SUBSCRIBE</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">Keyword</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Opt-in keyword used to interpret SUBSCRIBE event</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="EventType" class="slds-cell-wrap" rowspan="4" style="text-align:left;vertical-align:top;" headers="d32029e194 ">Unsubscribe</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">EventType</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Type of event that occurred</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">UNSUBSCRIBE</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">Keyword</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Keyword used to interpret UNSUBSCRIBE event</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">UnsubscribeSource</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Source of unsubscribe request</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">UnsubscribeReason</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Reason included in unsubscribe request</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="EventType" class="slds-cell-wrap" rowspan="2" style="text-align:left;vertical-align:top;" headers="d32029e194 ">Help</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">EventType</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Type of event that occurred</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">HELP</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">Keyword</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Keyword used to interpret HELP event</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="EventType" class="slds-cell-wrap" rowspan="6" style="text-align:left;vertical-align:top;" headers="d32029e194 ">Confirmation</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">ContactPointPhoneNumber OR MOPhoneNumber</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Phone number where the confirmation message was received OR phone number where
              the confirmation message was sent</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">SenderID</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Short or long code that received message and sent confirmation</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">Message</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Message text received</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">EventType</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Type of event that occurred</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">CONFIRMATION</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">Keyword</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Keyword used to interpret CONFIRMATION event</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">IndividualID</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Unique identifier of recipient</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="EventType" class="slds-cell-wrap" rowspan="7" style="text-align:left;vertical-align:top;" headers="d32029e194 ">Click</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">EventType</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Type of event that occurred</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">CLICK</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">LinkName</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Name or alias for clicked link</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">LinkURL</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Full target URL of clicked link</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">ResolvedURL</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Personalized URL for clicked link</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">RecipientPhone</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Phone number associated with the clicked link</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">UserAgent</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Browser-provided information about the device, OS, browser, and client used
              when the message was clicked. Salesforce doesn’t guarantee the accuracy or
              completeness of this data. Use as reference only.</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">IndividualID</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Unique identifier of recipient</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="EventType" class="slds-cell-wrap" rowspan="5" style="text-align:left;vertical-align:top;" headers="d32029e194 ">Undelivered</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">EventType</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Type of event that occurred</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">UNDELIVERED</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">MessageID</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Unique identifier for the originating send</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">Message</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Message text received</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">DeliveryErrorText</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Available standard error text</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e197 ">DeliveryErrorCode</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e200 ">Standard error code mapped to supplier error code</td>

            <td data-label="Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d32029e203 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Sample Use Case

After the events take place, you can use the data captured to create segments for use in sending targeted messages. For example, you can create a segment of unified individuals based on who clicked links from your messages at least three times in the past month. Segment on the EventDateTime value associated with the Open event types, then collect the IndividualID values to determine who receives further messages.