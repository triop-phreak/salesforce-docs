---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8daf5a65258fcbe2d478cabc3500ca43c3c2ead95c3fd6b6eb9ea22335749cb9
title: Manage Visit Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca6d0db063c5ba636d0b9a55bcb72df5818d82aaf511c5f92ccde6af42a287d1
description: The Visit Calendar in Adaptive UI provides an interactive calendar interface for managing visit schedules in the Consumer Goods Cloud mobile app.
products:
  - Consumer Goods
release: "264"
---
# Manage Visit Calendar

The Visit Calendar in Adaptive UI provides an interactive calendar interface for managing visit schedules in the Consumer Goods Cloud mobile app.

### Required Editions

It delivers an intuitive weekly and daily layout to help field reps stay organized, adapt to device orientation, and manage field execution with real-time updates and effortless navigation.

To perform activities related to a visit, use the Visit Calendar page. By default, the Visit Calendar page shows the weekly view.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

![Visit map with filters and store locations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/consumer_goods_retail_execution_on_core/images/cg_retail_visit_calendar.png)

To plan your visits, from the Home Page, tap **Calendar View** in the header navigation. This view shows the scheduled and in-progress visits for the week.

## Managing Visits in the Calendar

You can perform the following tasks directly from the Visit Calendar page:

- Calendar Navigation: Standalone header controls include previous and next week buttons, a Today button, week-range displays, and an integrated date picker for quick date selection.
- Section Toggle: An icon-only button in the header allows reps to collapse or expand the planning side panel to maximize calendar viewing area.
- Event Display: Displays visit cards with customizable primary and secondary lines, locale-aware time formatting, and selection highlight rings.
- Direct Event Tap: Tapping an event directly opens its context menu, removing unnecessary intermediate steps.
- Drag and Drop: Move visits across time slots with live visual time feedback during dragging.
- Current Time and Overflow: Highlights the active time with a visual line and presents a themed +N more badge when a day cell exceeds capacity, which opens a popover listing all visits.
- Trip and Job List Planning: Organize, create, update, or schedule visits using predefined trip routes or promotion job lists directly from the planning panel.
- Supervisor Capabilities: Supervisors can switch views and reassign schedules using the **Choose User** action menu option.
- Barcode Scan Creation: Create visits on the fly by scanning customer barcodes.

## Additional Actions

Tap the action menu icon on the top-right corner to access extended visit planning tools:

 
| Action | Description |
| --- | --- |
| Automatic Planning | Replicate your current visits to the current week and subsequent weeks. |
| Create Trip List | Plan visits based on a predefined sequence of customers. |
| Update Trip List | Update an existing trip and edit its description, validity, and scheduled days. |
| Delete Trip List | Delete an existing trip list. |
| Set Default Call Type | Select a call or visit type that is applied by default when creating new visits. |
| Daily View | Switch to the daily schedule view to see visits ordered by optimized route and planned timing. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_execution_on_core-264-0-0-production-enus/4f5bdb53-0aec-42e6-b78a-03c94cba4e42/images/icon_note.png)

Note You can delete visits (except completed visits) if Delete Allowed is enabled in the associated visit template.