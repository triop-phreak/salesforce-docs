---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 854a2291cdd85d34f3b846c101d394fd5486c5991ab6f8f98d7887755a3aa31d
title: Subscribe to the InsAsyncJobStatusNotification Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_subscribe_to_the_insasyncjobstatusnotification__event.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_subscribe_to_the_insasyncjobstatusnotification__event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09edace6173eec68cb9a9f75a7ccb25181ab0103f6e8e5622f4ee931a0c7f6a9
description: Out-of-sequence endorsement works asynchronously after you initiate the policy issuance with the new modifications. After an out-of-sequence endorsement completes, an event is published. Subscribe to these events to support additional custom notification types, such as sending emails to the customers.
products:
  - Insurance
release: "264"
---
# Subscribe to the InsAsyncJobStatusNotification Event

Out-of-sequence endorsement works asynchronously after you initiate the policy issuance with the new modifications. After an out-of-sequence endorsement completes, an event is published. Subscribe to these events to support additional custom notification types, such as sending emails to the customers.

By default, you have the **Out-of-Sequence Endorsement** custom notification type enabled in your org. It enables bell notifications to notify you about the status of an async out-of-sequence endorsement job.

Event Name: InsAsyncJobStatusNotification

The InsAsyncJobStatusNotification platform event includes these custom fields:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d315665e52">API Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d315665e55">Field Label</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d315665e58">Data Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d315665e61">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e52 ">Additional Information</td>

          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e55 ">AdditionalInformation__c</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e58 ">Long Text Area</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e61 ">The additional information about the event.</td>

        </tr>
        <tr class="">
          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e52 ">Insurance Async Bulk Request</td>

          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e55 ">AsyncJobRequestId__c</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e58 ">Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e61 ">The Insurance Async Bulk Request associated with the event.</td>

        </tr>
        <tr class="">
          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e52 ">Insurance Async Bulk Request Status</td>

          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e55 ">AsyncJobRequestStatus__c</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e58 ">Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e61 ">The status of the Insurance Async Bulk Request.</td>

        </tr>
        <tr class="">
          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e52 ">Event Name</td>

          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e55 ">EventName__c</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e58 ">Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e61 ">The name of the event.</td>

        </tr>
        <tr class="">
          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e52 ">Message</td>

          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e55 ">
            <p style="margin-bottom:0;">Message__c</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e58 ">Long Text Area</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e61 ">The message that's sent with the notification.</td>

        </tr>
        <tr class="">
          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e52 ">Action Name</td>

          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e55 ">ActionName__c</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e58 ">Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e61 ">The name of the action that's associated with the notification.</td>

        </tr>
        <tr class="">
          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e52 ">Notification Name</td>

          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e55 ">NotificationName__c</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e58 ">Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e61 ">The name of the notification.</td>

        </tr>
        <tr class="">
          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e52 ">Subject</td>

          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e55 ">
            <p style="margin-bottom:0;">Subject__c</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e58 ">Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e61 ">The subject of the asynchronous job status notification event.</td>

        </tr>
        <tr class="">
          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e52 ">Target Object</td>

          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e55 ">TargetObject__c</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e58 ">Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e61 ">The target object for the async job status notification.</td>

        </tr>
        <tr class="">
          <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e52 ">Recipient</td>

          <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e55 ">Recipient__c</td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e58 ">Long Text Area</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d315665e61 ">The recipients of the notification.</td>

        </tr>
      </tbody>
    </table>

You can subscribe to platform event messages with flows or use Apex triggers to subscribe to platform event notifications. To learn more, see [Subscribing to Platform Events](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_subscribe.htm).