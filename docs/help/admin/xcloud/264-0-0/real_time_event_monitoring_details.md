---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65a7002834f1a93fd0fb268e50ee52fd192cf6100d3b8b4fb447ba8a175a002c
title: Stream and Store Event Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/real_time_event_monitoring_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e086f38a53f074148db3de2ac7fac1f5f82c955532fe8680ea8e0ef29800c9da
description: Explore how you can use the objects in Real-Time Event Monitoring to stream and store event data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Stream and Store Event Data

Explore how you can use the objects in Real-Time Event Monitoring to stream and store event data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning
            Experience.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
            <p style="margin-bottom:0;">Requires Salesforce Shield or Salesforce Event Monitoring add-on
              subscriptions.</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Manage Real-Time Event Monitoring Events](https://help.salesforce.com/s/articleView?id=xcloud.event_monitoring_monitor_events_with_event_manager.htm&release=264.0.0&type=5)**  
    Manage streaming and storage settings for Real-Time Event Monitoring events declarative with the Event Manager. You can also manage settings programmatically with the Metadata API. Real-Time Event Monitoring helps you monitor and detect standard events in Salesforce in near real-time. You can store the event data for auditing or reporting purposes. You can create transaction security policies using Condition Builder—a point-and-click tool—or Apex code.
- **[Real-Time Event Monitoring Data Streaming](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_streaming.htm&release=264.0.0&type=5)**  
    Use Real-Time Event Monitoring to subscribe to standard events published by Salesforce to monitor activity in your org. You can subscribe to this data from an external data system of your choice using a Pub/Sub API client, or use event relays to send the real-time events to Amazon EventBridge.
- **[Real-Time Event Monitoring Data Storage](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_storage.htm&release=264.0.0&type=5)**  
    With Real-Time Event Monitoring, you can store and query event data in Salesforce objects. Many of the storage events are Salesforce big objects, which are ideal for storing large volumes of data for up to six months. A big object stores the data natively in Salesforce so you can access it for reporting and other uses. Some storage events, such as for Threat Detection, are standard Salesforce objects.
- **[Use Batch Apex Queries With Real-Time Event Monitoring](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_batch_query.htm&release=264.0.0&type=5)**  
    Use Bulk API and batch Apex to query real-time events.