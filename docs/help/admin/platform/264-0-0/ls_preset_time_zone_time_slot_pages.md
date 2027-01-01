---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1270ed857d9116a73bda0e73bbcf91d36561d8cf7abd621e39b818768222990
title: Preset a Time Zone for Appointment Time Slot Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_preset_time_zone_time_slot_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_preset_time_zone_time_slot_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 219d177dbd2dae488472c8f721bc69e8edb07f86502f7a059562dac92a5ca1dd
description: Use the Default Time Zone attribute in Salesforce Scheduler flows to set a default time zone for all the pages that show appointment time slots. Or dynamically set a time zone for each page according to the selected service resource, service territory, customer, or browser time zone.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Preset a Time Zone for Appointment Time Slot Pages

Use the Default Time Zone attribute in Salesforce Scheduler flows to set a default time zone for all the pages that show appointment time slots. Or dynamically set a time zone for each page according to the selected service resource, service territory, customer, or browser time zone.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41208e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41208e66 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41208e66 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41208e66 ">To run a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41208e66 ">Run Flows</td>

          </tr>
        </tbody>
      </table>

The Default Time Zone attribute is available on the Select Service Appointment Time, Select Service Resource and Service Appointment Time, and Select Service Resource pages in appointment flows.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Create a flow or edit an existing flow.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note Before you can edit a flow, you must deactivate it.
3. Set the value of the Default Time Zone attribute in one of these ways.
    
    - To set a default time zone for a time slot page, enter a time zone in the Default Time Zone attribute on the corresponding flow screen component.
    - To quickly set one default time zone for all time slot pages, use the provided DefaultTimeZone flow variable to set the value of the attribute.
    - To dynamically set a time zone, apply custom logic to set the value of the attribute.
    
    For the time zone value, use an ID from the [list of supported time zones](https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_timezone.htm&type=5&language=en_US). For example, `America/Los_Angeles`.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note If you don’t specify a value for the Default Time Zone attribute, the time slots are shown in the user’s (appointment scheduler’s) time zone.
4. Save your changes, and then activate the flow.