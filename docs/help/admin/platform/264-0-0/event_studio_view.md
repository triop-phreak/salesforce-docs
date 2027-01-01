---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea44cd2e849740c5adc9198b1ac1e775eba92bfec812f29f8c52e6d666b40b61
title: View Event Publishers and Subscribers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/event_studio_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.event_studio_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ec7609db424a994c2a4b85603b564180687c9cbf2d9a2175c9c5e08d5434b68
description: Track existing event publishing and consumption metrics on your Salesforce Event Bus based on event publishers and event subscribers.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# View Event Publishers and Subscribers

Track existing event publishing and consumption metrics on your Salesforce Event Bus based on event publishers and event subscribers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span id="event_studio_view__platform_events_editions_ph"><a name="event_studio_view__platform_events_editions_ph"></a><strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Enterprise</strong>, and <strong>Developer</strong> Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d208828e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208828e73 ">To create and edit platform event definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208828e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Event Publishers tab uses these fields to provide a list of entities generating and sending events onto the Salesforce Event Bus, so you can see how various components contribute to your event publish entitlements.

- Publish Method: The method used to publish the event, such as Apex, flow, system, Pub/Sub API, REST API, Bulk API, or SOAP API.
- Number of Events Published: The count of events each publisher sent,‌ in a time series or as a total for the last 24 hours.
- Last Publish Time: The timestamp of the method’s most recent event publish in your local time zone.

The Event Subscribers tab uses these fields to offer insights into which clients listen for and consume events from the Event Bus, helping you monitor usage against your event delivery entitlements.

- Subscription Method: The method used to subscribe to events, such as Apex, Pub/Sub API, streaming API, Lightning web component, or Event Relay.
- Number of Clients (Subscriber ID): The number of distinct subscriber clients for this subscription method.
- Number of Events Delivered: The count of events delivered to the subscriber.
- Last Delivery Time: The timestamp of the delivery method's most recent event delivery in your local time zone.

To view event metrics:

1. From Setup, enter Events in the Quick Find box, then select **Event Studio**.
2. To view a list of entities sending events, click **Event Publishers**.
3. To view a list of clients consuming events, click **Event Subscribers**.