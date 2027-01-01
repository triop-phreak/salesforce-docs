---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35e50775c6fa3a558ca05f7aed090402a9dac45f133d936ef8a5de3924b0fc02
title: Lobby Management for Scheduled Service Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_lobby_scheduled_appointments.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_lobby_scheduled_appointments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdcd57e9a632da2e560a67e705a77aabc3852a59d430c3e6c2cc3d5c177161e4
description: Greeters can use lobby management to check in customers, monitor their wait time, or mark them as a no-show. Greeters can also reschedule or reassign an appointment if the assigned service resource is unavailable. Lobby management notifies service resources when their customers are waiting to be attended.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Lobby Management for Scheduled Service Appointments

Greeters can use lobby management to check in customers, monitor their wait time, or mark them as a no-show. Greeters can also reschedule or reassign an appointment if the assigned service resource is unavailable. Lobby management notifies service resources when their customers are waiting to be attended.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Keep these things in mind when you use lobby management for scheduled service appointments.

- You must create the No-show status for the Service Appointment object. Use `No-Show` as the API name, and then map the No-show status to the Canceled status category.
- If a service appointment doesn’t appear in the Scheduled Service Appointments list, make sure that its parent record (for example: Account or Work Order) exists in the org and is shared with the user. Lobby management excludes a service appointment when it can’t resolve the appointment’s relationship to the parent record due to data sampling in sandboxes or record-level security restrictions.

- **[Manage Scheduled Appointments Using Lobby Management](https://help.salesforce.com/s/articleView?id=service.wfs_lobby_manage_scheduled_appointments.htm&release=264.0.0&type=5)**  
    In lobby management, the Scheduled Service Appointments list shows current, upcoming, and past appointments. Use various options in the Scheduled Service Appointments list to view and manage appointments scheduled for a day.