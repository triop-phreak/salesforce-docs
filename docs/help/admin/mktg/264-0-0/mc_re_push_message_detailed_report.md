---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 825ad173165a059837e87751c76e46278f8c4566a80a9a351d508b68c365ecf9
title: Push Message Detail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_push_message_detailed_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_push_message_detailed_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 417c54e663d13211cd37ea86d2948db0066ae30e8e88abfb27dda28aa430d8d7
description: Learn about the information presented in the Push Message Detail report in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Push Message Detail

Learn about the information presented in the Push Message Detail report in Marketing Cloud Engagement.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6376e36">Field Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6376e39">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">Date</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Date the report was run</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">ClientID</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Business Unit ID or Member ID number for the sent message</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">EID</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Enterprise ID number for the sent message</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">AppName</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Name of the mobile app message was sent to; configured in MobilePush
            Administration</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">MessageName</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">
            <p>Name of the message sent.</p>
            <p style="margin-bottom:0;">This field is populated by the name of the Push Activity in Journey
              Builder.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">MessageID</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">ID number of the sent message</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">Template</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Template of the sent message: Outbound, Location Entry, Location
            Exit, or Beacon</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">Format</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Format of the sent message: Application Alert or Application Alert
            &amp; Landing Page</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">GeofenceName</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Names of all geofence locations associated with the message</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">PageName</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Subject field of the CloudPage that is associated with the
            message</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">Campaigns</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Name of the campaign associated with the sent message</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">DeviceID</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">ID of the device that received the message. The Device ID is a unique
            identifier assigned to a specific mobile device owned by a
            contact.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">ContactKey</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">ID of the contact that owns the device that received the message but
            not the ID of the device; one contact could have multiple devices. The
            ContactKey matches the <a href="https://help.salesforce.com/s/articleView?id=mktg.mc_mp_contact_or_subscriber_key.htm&amp;language=en_US" target="_blank">Contacts and Devices</a> ID. The ContactKey indicates the
            subscriber associated with the device when the report is run.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">DateTimeSend</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Date and time, in UTC-6, that the message was sent</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">MessageContent</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Content of the message. This field shows AMPscript, if used.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">MessageOpened</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Whether the message was opened on the device corresponding to the
            Device ID</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">OpenDate</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">When the message was opened</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">TimeInApp</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">How many seconds the user spent in the app after opening the message.
            Measured from the time the subscriber opens the app to the time the app
            goes into the background.</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">Platform</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Operating system of the device</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">PlatformVersion</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Version of the operating system</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">Status</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">
            <p>Status of the send job at the device level. This field tells you
              whether the job succeeded or failed for the device.</p>
            <p style="margin-bottom:0;">Expected values are Success, Failed, and Blank only if there’s no
              returned data on the send.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">PushJobID</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">ID of the job to use when troubleshooting with support</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">SystemToken</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Unique key that is used by Google or Apple to identify the device for
            sending</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">InboxDownload</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Date and time the message was downloaded</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">InboxOpen</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Date and time Inbox was opened</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">IosMediaUrl</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Media URL for devices using an Apple operating system</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">AndroidMediaUrl</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Media URL for devices using an Android operating system</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">MediaAlt</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">Alt text for media</td>

        </tr>
        <tr class="">
          <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e36 ">RequestID</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6376e39 ">The unique identifier for every request</td>

        </tr>
      </tbody>
    </table>

For more details about error counts, visit the Google Cloud Messaging site and look for [Downstream message error response codes](https://firebase.google.com/docs/cloud-messaging#error-codes).

#### See Also

- [Mobile Studio Reports](https://help.salesforce.com/s/articleView?id=mktg.mc_re_mobile_studio_reports.htm&release=264.0.0&type=5 "View a list and description of Mobile Studio reports available in the Reports tool.")
- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&release=264.0.0&type=5 "Create and run a standard report in Marketing Cloud Engagement.")
- [Contacts and Devices](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_contact_or_subscriber_key.htm&language=en_US)