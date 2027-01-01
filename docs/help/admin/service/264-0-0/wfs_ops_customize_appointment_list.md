---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12935d237ac019ebb7e0c9ea2c3b3e817f2c3c682cb2c2e92646a0bb0b9712f7
title: Customize the Appointment List in the Operations Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_ops_customize_appointment_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_ops_customize_appointment_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ad12fcb1ca4396707b7fd42325e93b501d0212536e4de1875eb738e2c44b1b8
description: Find the appointments, visits, and interactions that you need to schedule or reschedule by customizing, filtering, and searching the appointment list.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Customize the Appointment List in the Operations Console

Find the appointments, visits, and interactions that you need to schedule or reschedule by customizing, filtering, and searching the appointment list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Use the appointment list to quickly locate the appointments, visits, and interactions that you need to schedule or reschedule. You can configure what information appears in the list and how it appears.

Use the Operations Console to work with the appointment list in these ways:

- [Configure appointment list settings](https://help.salesforce.com/s/articleView?id=service.wfs_ops_customize_appointment_list.htm&release=264.0.0&type=5 "Define whether the appointments in the list match the service territories and dates that appear on the Gantt.") to match the list to the Gantt.
- [Filter the appointment list](https://help.salesforce.com/s/articleView?id=service.wfs_ops_customize_appointment_list.htm&release=264.0.0&type=5 "Use filters to define which appointments to show in the appointment list.") by appointment status or type.
- [Search for appointments](https://help.salesforce.com/s/articleView?id=service.wfs_ops_customize_appointment_list.htm&release=264.0.0&type=5 "Search for appointments in the current list or in all appointment lists.") in the current list or in all lists.
- [Select a list view](https://help.salesforce.com/s/articleView?id=service.wfs_ops_customize_appointment_list.htm&release=264.0.0&type=5 "Select a list view to work in when you've created list views or your admin shared one with you.") to work in.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note The Appointment Number column shows the ID of the service appointment, visit, or interaction. The other columns show information from the service appointment that's attached to the visit or interaction.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note You can't sort the Appointment Number column.

## Configure Appointment List Settings

Define whether the appointments in the list match the service territories and dates that appear on the Gantt.

1. Click the Settings icon and select **Gantt and Appointment List**.
2. Select **Appointment List**.
3. Select **Match Gantt service territories** to show only appointments for the service territories that are shown on the Gantt.
    
    To show appointments from all service territories and appointments without an assigned service territory, deselect **Match Gantt service territories**.
4. Select **Match Gantt dates** to show only appointments that are scheduled on the Gantt or that can be scheduled on the Gantt within the visible date range.
5. Save your changes.

## Filter the Appointment List

Use filters to define which appointments to show in the appointment list.

You can filter the list to show only unscheduled, scheduled, or canceled appointments, appointments with Gantt rule violations, field appointments, or on-site appointments. You can select only one filter at a time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/images/icon_note.png)

Note Filters don't narrow the records that appear on the Gantt.

1. Click the Filter icon above the appointment list.
    
    The filter options appear.
2. Click a filter.
    
    The list shows the appointments that match the filter.
3. To remove the filter, click it again or select a different filter.

## Search for Appointments in the Appointment List

Search for appointments in the current list or in all appointment lists.

If you applied a filter, the search looks only for appointments that match the filter. When you search all lists, you can use search terms for all appointment information, not just the information that appears in the columns.

1. Click the search box and select whether to search the current list or all lists.
2. Enter at least three characters.
    
    For visits and interactions, you can search only for their IDs, which appear in the **Appointment Number** column.

## Select a List View

Select a list view to work in when you've created list views or your admin shared one with you.

By default, the appointment list shows all appointments, visits, and interactions in the All Appointments list view.

Click the name of the current list view and select a different view from the list.