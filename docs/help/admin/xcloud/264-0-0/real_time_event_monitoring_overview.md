---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03934a535bf77d586eecefd66eca514e323f121ac762417f31f4768ce399ce9c
title: Event Monitoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/real_time_event_monitoring_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33956e5d54b92f3a3e472e0af43b911aaa6c66a3fd83b478938c4f18a2d34462
description: Event Monitoring gives you access to detailed performance, security, and usage data on all your Salesforce apps. See who is accessing critical business data when, and from where. Understand user adoption across your apps. Troubleshoot and optimize performance to improve the end-user experience. Event Monitoring data is tracked via the API and surfaces many event logs in the Event Log Browser. You can directly query event log objects, visualize event data in dashboards, or import logs into data visualization or application monitoring tools like CRM Analytics, Splunk, or New Relic. To get started, check out our Event Monitoring training course.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Event Monitoring

Event Monitoring gives you access to detailed performance, security, and usage data on all your Salesforce apps. See who is accessing critical business data when, and from where. Understand user adoption across your apps. Troubleshoot and optimize performance to improve the end-user experience. Event Monitoring data is tracked via the API and surfaces many event logs in the Event Log Browser. You can directly query event log objects, visualize event data in dashboards, or import logs into data visualization or application monitoring tools like CRM Analytics, Splunk, or New Relic. To get started, check out our Event Monitoring training course.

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

With Event Monitoring, gain greater insights into:

- Who viewed what data and when
- Where data was accessed
- When a user changes a record using the UI
- Who is logging in and from where
- Who in your org is performing actions related to Platform Encryption administration
- Which admins logged in as another user and the actions the admin took as that user
- How long it takes a Lightning page to load
- Threats detected in your org, such as anomalies in how users view or export reports, session hijacking attacks, or credential stuffing attacks

As a best practice, before creating transaction security policies, you can view or query events to determine appropriate thresholds for normal business usage.

- **[Quick Start: Event Monitoring](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_quick_start.htm&release=264.0.0&type=5)**  
    If you're new to Event Monitoring, this quick start guide walks you through the most direct path to get set up. Event Monitoring gives you access to detailed performance, security, and usage data on all of your Salesforce apps.
- **[Event Monitoring Definitions](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_definitions.htm&release=264.0.0&type=5)**  
    Keep these terms in mind when working with Event Monitoring and real-time events.
- **[Enable Access to Event Monitoring](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_enable.htm&release=264.0.0&type=5)**  
    You can set user access to Event Monitoring through profiles and permission sets.
- **[Considerations for Using Event Monitoring](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind as you set up and use Real-Time Event Monitoring.
- **[Real-Time Events](https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_events.htm&release=264.0.0&type=5)**  
    Subscribe to real-time Events published by Salesforce to monitor activity in your org. You can store the event data for auditing or reporting purposes. You can also create transaction security policies by using Condition Builder—a point-and-click tool—or Apex code. You can subscribe to this data from an external data system of your choice.
- **[Transaction Security](https://help.salesforce.com/s/articleView?id=xcloud.enhanced_transaction_security_policy_types.htm&release=264.0.0&type=5)**  
    Transaction Security is a framework that intercepts real-time events and applies appropriate actions to monitor and control user activity. Each transaction security policy has conditions that evaluate events and the real-time actions that are triggered after those conditions are met. The actions are Block, Multi-Factor Authentication, and Notifications. Before you build your policies, understand the available event types, policy conditions, and common use cases. Transaction Security is included in Real-Time Event Monitoring.
- **[Threat Detection](https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_threat_detection.htm&release=264.0.0&type=5)**  
    Threat Detection uses statistical and machine learning methods to detect threats to your Salesforce org. While Salesforce identifies these threats for all Salesforce customers, you can view the information in the events with Threat Detection in Event Monitoring and investigate further if necessary. Threat Detection events do not count towards standard object storage limits.
- **[Event Log File Browser](https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_elf_browser.htm&release=264.0.0&type=5)**  
    Event Log File (ELF) Browser in Setup gives you quick access to event log files so you can explore and download all of your event log file data.
- **[Store and Query Log Data with Event Log Objects](https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_event_log_objects.htm&release=264.0.0&type=5)**  
    The Event Log Object framework surfaces event data stored in standard objects called Event Log Objects. They store critical event data that you can query via Salesforce Platform APIs. Event log objects contain many but not all events currently represented in the Event Log File framework. Unlike Event Log Files, which surface event data as CSV files, Event Log Objects allow querying of similar data via SOQL.

#### See Also

- [_Salesforce Help_: What’s the Difference Between the Salesforce Events?](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro_other_events.htm)
- [_Learning Map_: Shield Learning Map](https://shieldlearningmap.com)