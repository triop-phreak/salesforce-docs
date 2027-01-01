---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6de164c21b554adbfe42c53237b2d4c79adc11669c7f094d4b639d76d50d2a6
title: Wait Until Date Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_wait_until_date.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_until_date.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b48f2483e1c209d40343e84cd2bacc5830efd96c22cfd9c378647c48ab9d22a
description: Resume a flow at a specific date and time.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Wait Until Date Element

Resume a flow at a specific date and time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

- Flows that contain Wait elements must be autolaunched.
- If a flow includes Wait elements and screens, choice, or choice sets, you can’t activate or run it.
- Before you add a Wait element to your flow, understand the special behavior and limitations. Learn more in [Paused Flow Interview Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_pause.htm&release=264.0.0&type=5 "Before you design flows that contain one or more Wait elements, understand the behavior and guidelines.")
- Flow Builder saves your expand and collapse preferences for this element locally in your browser, and this setting does not affect other users’ view. If you clear your browser's site data or use a different browser, your preferences reset to the default expanded view.

## Specify a Calendar Date and Time

To resume a flow at calendar date and time, select **Enter Date**. For example, you can resume a flow ahead of a peak selling period for your business.

![The Wait Until Date element open to the Enter Date settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_wait_until_date_calendar.png)

 
| Field | Description |
| --- | --- |
| **Resume Date** | The date to resume the flow. |
| **Resume Time** | The time to resume the flow. |
| **Time Zone** | The time zone used to resume the flow. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

If you specify no resume rime or time zone, the flow resumes at 12 AM in your org's time zone. If you specify a resume time and no time zone, the flow resumes at the specified time in your org’s time zone.

## Get from Attribute

To resume a flow at a record attribute’s date or datetime value, select **Get from Attribute**. For example, you can resume a flow before a customer’s contract renewal date.

![The Wait Until Date element open to the Get from Attribute settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_wait_until_date_attribute.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note If you select an attribute with a date or datetime value that is in the past or an attribute with no date or datetime value, the flow pauses, then resumes immediately. If you select a date in the past and you selected Resume at a specific time of day, the flow resumes on the next occurrence of the time you specified.

To resume at a time relative to the attribute’s date or datetime value, select Resume on a date and time relative to the field’s date or datetime value.

To resume at a specific time of day, select Resume at a specific time of day. An attribute with only a date will resume the flow at 12 AM in your org's time zone on that date.

 
| Field | Description |
| --- | --- |
| **Attribute** | The attribute with the date or datetime value used to resume the flow. |
| **Number** | The number of units used to resume the flow. For example, 2. |
| **Unit** | The unit of time used to resume the flow. For example, days. |
| **When** | The relative timing used to resume the flow. For example, before. |
| **Resume Time** | The time to resume the flow. |
| **Time Zone** | The time zone used to resume the flow. |