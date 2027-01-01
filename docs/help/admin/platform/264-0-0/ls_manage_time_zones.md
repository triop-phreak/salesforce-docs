---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2347f1fa02d0b5a0ab8418bdbc810e8f98b6f02488c40f55b1fdbe525fe2711
title: Manage Time Zones for Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_manage_time_zones.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_manage_time_zones.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36fccfd27f0fcf5d2b1f964386e144691940235100a8fd57ce62e65b127422e2
description: Preset a default time zone for appointment time slot pages or dynamically set a time zone for them. Enable the time zone dropdown list on time slot pages to let users schedule appointments in the time zones they prefer.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Manage Time Zones for Appointments

Preset a default time zone for appointment time slot pages or dynamically set a time zone for them. Enable the time zone dropdown list on time slot pages to let users schedule appointments in the time zones they prefer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Preset a Time Zone for Appointment Time Slot Pages](https://help.salesforce.com/s/articleView?id=platform.ls_preset_time_zone_time_slot_pages.htm&release=264.0.0&type=5)**  
    Use the Default Time Zone attribute in Salesforce Scheduler flows to set a default time zone for all the pages that show appointment time slots. Or dynamically set a time zone for each page according to the selected service resource, service territory, customer, or browser time zone.
- **[Set a Time Zone for the Review Appointment Page](https://help.salesforce.com/s/articleView?id=platform.ls_set_time_zone_review_page.htm&release=264.0.0&type=5)**  
    By default, the appointment review page shows the scheduled appointment time in the same time zone that was selected on the appointment time slot page. However, you can override the default behavior and set a different time zone for the review page using the Time Zone attribute.
- **[Enable Multiple Time Zone Selection](https://help.salesforce.com/s/articleView?id=platform.ls_enable_multiple_time_zone_selection.htm&release=264.0.0&type=5)**  
    In your appointment flows, when you set the Show Time Zone Pick List attribute to True, the appointment time slot pages show a dropdown list with all the time zones supported in Salesforce. When scheduling appointments, users can select the time zone in which they want to see the appointment time slots.
- **[Use Service Territory Time Zone on Flow Screens](https://help.salesforce.com/s/articleView?id=platform.ls_use_service_territory_time_zone_on_flow_screens.htm&release=264.0.0&type=5)**  
    By default, Salesforce Scheduler shows time based on the time zone of the user who's scheduling the flow. But sometimes it makes more sense to show time based on the time zone of the selected service territory. For example, when customer service representatives schedule appointments for multiple locations. In such scenarios, set the value of the DefaultTimeZone variable to use the service territory time zone.