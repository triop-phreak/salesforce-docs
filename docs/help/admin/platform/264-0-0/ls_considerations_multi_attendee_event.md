---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 735cced067d791d8680f157a04450bf8a3e12acdd5ad45e5c4df7efaa0b8a6d0
title: Considerations for Multiple Service Resource Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_considerations_multi_attendee_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_considerations_multi_attendee_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f275dadfbca34391089012d09ed236e1a4547c2d9a5d625a61871a6c14d421b9
description: Here are some things to keep in mind for events that have multiple service resources.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Considerations for Multiple Service Resource Events

Here are some things to keep in mind for events that have multiple service resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- A multiple service resource event is created only when the primary service resource has the Edit Event permission.
- If a non-primary service resource doesn’t have the Edit Event permission, then Scheduler doesn't add that service resource to the event.
- Attendees RSVP isn’t supported for events that are linked to a service appointment.
- If a service appointment exists before you enable the Multiple Service Resource Event setting, the events that are related to the appointment remain individual events and Salesforce Scheduler doesn't show the other service resources. To view the complete list of service resources, modify the existing service appointment after enabling this setting.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note We recommend that you modify a service appointment but not the event associated with it. The changes that you make to the service appointment are automatically reflected in the event details. For example, you can add additional resources to the service appointment to reflect them in the event as attendees. Adding attendees to the event doesn’t modify the assigned resources of the service appointment. Moreover, we recommend that you use Scheduler APIs to modify service appointments.
- If you enable the Multiple Service Resource Event setting, create an appointment using the group appointment mode, and include multiple resources along with multiple contacts as attendees for the group appointment. In this scenario, the Related list of the group service appointment doesn’t show the child events under Assigned Resource for the secondary service resources.