---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d759bfcbc2ef57e30f84b15a96d05cf29cf876bb1331b869e083c6b86f2d211
title: CalendarControl
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_calendarcontrol_adaptive_ui.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_calendarcontrol_adaptive_ui.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80794ff446d8867e3f281848b5e28467030d1bf8ab1bb50568947cc775f3c6bd
description: The CalendarControl element provides an interactive calendar interface designed for date or time management and visit planning within Salesforce Consumer Goods Cloud.
products:
  - Consumer Goods
release: "264"
---
# CalendarControl

The CalendarControl element provides an interactive calendar interface designed for date or time management and visit planning within Salesforce Consumer Goods Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

The table lists the CalendarControl attributes.

   
| Attribute | Type | Required | Description / Pattern |
| --- | --- | --- | --- |
| name | String | Yes | Unique name of the Calendar control. |
| dataSource | String | Yes | Defines the data linked to the calendar control (ListObject Referenced). |
| dateFromAttribute | String | No | Attribute of the data source specifying the start date for the calendar item. |
| dateThruAttribute | String | No | Attribute of the data source specifying the end date for the calendar item. |
| timeFromAttribute | String | No | Attribute of the data source specifying the start time for the calendar item. |
| timeThruAttribute | String | No | Attribute of the data source specifying the end time for the calendar item. |
| allDayAttribute | String | No | Attribute of the data source indicating if the item is an all-day event. |
| firstLine | String | Yes | First line of information displayed on an item/call tile. |
| secondLine | String | Yes | Second line of information displayed on an item/call tile. |
| secondLineTimeFormat | String | No | Optional time format pattern (for example, "h:mm A" shows "1:00 PM"). Falls back to the locale default if omitted. |
| backgroundColorAttribute | String | No | Attribute of the data source specifying tile background color. |