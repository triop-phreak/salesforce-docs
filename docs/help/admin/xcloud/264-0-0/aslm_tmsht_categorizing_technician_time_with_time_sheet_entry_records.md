---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5615e579cb2759a45e68590160448288869692fd87b8d7c28b722e46585a5a41
title: Categorizing Technician Time with Time Sheet Entry Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_tmsht_categorizing_technician_time_with_time_sheet_entry_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_tmsht_categorizing_technician_time_with_time_sheet_entry_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2d84fe2527d858c5062d58b0da46f1520f78ee89d11a225a6ade167f64950f9
description: The Time Sheet Entry records represent the time that a technician spends on a field service task. To ensure compliance with labor laws, use the Time Sheet Entry record to categorize the time your technician has spent on different tasks in a shift.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Categorizing Technician Time with Time Sheet Entry Records

The Time Sheet Entry records represent the time that a technician spends on a field service task. To ensure compliance with labor laws, use the Time Sheet Entry record to categorize the time your technician has spent on different tasks in a shift.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions of Field Service Plus for Energy &amp; Utilities, and all editions of Asset Service Lifecycle Management</td></tr></tbody></table>

  
| Name | API Name | Notes |
| --- | --- | --- |
| Break Time | BreakTime | Either paid or unpaid depending on the labor union and labor laws. Some unions mandate break time, so technicians can document a Time Sheet Entry with the category set to Break Time for compliance. |
| Drive Time | DriveTime | Either paid or unpaid. |
| Idle Time | IdleTime | Records wait times. For example, in a morning shuffle, Idle Time indicates the time it takes to wait for the scheduler to give a technician work for the day. |
| Meal Time | MealTime | Records meal times. |
| Meeting Time | MeetingTime | Records meeting times. |
| Other-Auto | OtherAuto | Automatically assigned to record time spent in miscellaneous tasks. |
| Other-Manual | OtherManual | Manually assigned to record time spent in miscellaneous tasks. |
| Spread Time | SpreadTime | Hours associated with work that isn’t associated with a Word Order/Work Order Line Item. |
| Work Time (default) | WorkTime | The only category that's automatically selected by Geolocation-Based Automation. |
| Mandatory Break Time | MandatoryBreakTime | Records break time that is mandated by the labor union. |
| Between Shifts | BetweenShift | Records time between shifts. The Field Service mobile app automatically adds this entry when technicians log multiple shifts in a day. |
| Vacation | Vacation | Records approved paid vacation time. |
| Unpaid Vacation | Unpaid Vacation | Records unpaid vacation time. |