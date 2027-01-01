---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78917e3fa64db113f2f8f8e178b87dca7c36a1509e12d615f447d51e5ab077ad
title: Salesforce Scheduler Implementation Guidelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 105ee8e454c6f2c12ad58f72d7a80ec8eca922c89a68788db328e62020025bb0
description: Learn about the limits and limitations that exist for Salesforce Scheduler and plan your implementation accordingly.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Salesforce Scheduler Implementation Guidelines

Learn about the limits and limitations that exist for Salesforce Scheduler and plan your implementation accordingly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Limited Support on Mobile Devices

- Salesforce Scheduler standard flow templates don’t support multi-resource scheduling on a mobile device.
- You can’t use Salesforce Scheduler in the Salesforce mobile app. Instead, we recommend using the mobile browser when you’re working with Scheduler on a mobile device. For more information, see [Supported Browsers and Devices for Lightning Experience](https://help.salesforce.com/articleView?id=xcloud.getstart_browsers_sfx.htm&type=5&language=en_US).
- Outbound flows aren’t supported on a mobile device.

## Flow-Specific Limitations

- Salesforce Scheduler standard flow templates support Chinese, Danish, Dutch, English, Finnish, French, German, Italian, Japanese, Korean, Norwegian, Portuguese, Russian, Spanish, Swedish, and Thai.
- The By name and the By previously scheduled service appointments options don’t show asset service resources (or assets). Proceed by selecting the By work type group, appointment type, or service territory option, and then select an asset on the page that shows the list of available service resources.
    
    ![Image showing the By previously scheduled service appointments option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_by_previous_appointments.png)
- On the flow screen where you select a service territory, the operating hours are shown in the time zone of the service territory’s operating hours and not in the user’s time zone.
- When you launch a flow by using an action button, it doesn't show the dynamic flow progress indicator as you proceed through the flow stages. The indicator is visible when a flow is launched via a quick action button.

## Limitations with Event Management, Concurrent Scheduling, and Multi-Resource Scheduling

- Concurrent scheduling and multi-resource scheduling don’t work together.
- Multi-resource scheduling supports a maximum of five required service resources, including asset service resources (or assets).
- With multi-resource scheduling enabled, Salesforce Scheduler flows don’t work when added to the sidebar of a record page.
- When anonymous scheduling is enabled, Salesforce Scheduler automatically selects a service resource for an appointment. As a result, even if multi-resource scheduling is enabled, Salesforce Scheduler can’t assign multiple resources to an anonymous appointment.
- To use the Event Management setting for inbound appointment flows, always use a community license that provides access to the Event object.
- When Event Management is enabled, you can’t edit Salesforce calendar events that are created via Salesforce Scheduler service appointments.
    
    Service Appointment must always be the parent object. Don’t directly edit a Salesforce calendar event. Instead, update the corresponding Service Appointment record, which, in turn, updates the event record.
- When Event Management is enabled, the subject field for the Event object is limited to 255 characters. However, if both Event Management and Block Resource Availability are enabled, Scheduler appends Block time before: or Block time after: in the subject field. Therefore, the limit for the subject field becomes 234 characters. Any character beyond the specified limits is truncated.
- Salesforce Scheduler doesn’t support multi-day scheduling. In other words, you can’t schedule appointments that span more than one day.

## Limitations for Scheduling Appointments for Cases

- Only partners and customer care reps can book an appointment for cases.
- Salesforce Scheduler doesn’t support booking an appointment for asset-related cases.
- When you book an appointment for a case related to an account, Salesforce Scheduler doesn’t consider the account preferences and operating hours defined for the account.
- When you book an appointment for a case that's related to an account or a contact, the booked appointment doesn’t show the details of the corresponding account or contact.
- You can't add Service Appointments to the Related tab of a case record page.