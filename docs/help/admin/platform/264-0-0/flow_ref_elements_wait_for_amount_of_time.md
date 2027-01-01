---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f00ec3a90845d73665bc1ab6dceb52d91587f1e19fcd0c5d067666199db0326
title: Wait for Amount of Time Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_wait_for_amount_of_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_for_amount_of_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7533d5689dcfc21b150126db61f7e648ef906165926c3f262c20ebc781a520ad
description: Resume a flow interview after a specific amount of time.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Wait for Amount of Time Element

Resume a flow interview after a specific amount of time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

- Flows that contain Wait elements must be autolaunched.
- If a flow includes Wait elements and screens, choice, or choice sets, you can’t activate or run it.
- Before you add a Wait element to your flow, understand the special behavior and limitations. Learn more in [Paused Flow Interview Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_pause.htm&release=264.0.0&type=5 "Before you design flows that contain one or more Wait elements, understand the behavior and guidelines.")
- Flow Builder saves your expand and collapse preferences for this element locally in your browser, and this setting does not affect other users’ view. If you clear your browser's site data or use a different browser, your preferences reset to the default expanded view.

![Configured Wait for Amount of Time element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_ref_elements_wait_for_amount_of_time.png)

 
| Field | Description |
| --- | --- |
| **Amount of Time** | How long to wait until resuming the flow. |
| **Resume at a specific time of day** | Specifies whether to wait to resume a flow until a specific time of day. When enabled, if the specified amount of time expires after the resume time, the flow doesn’t resume until the resume time on the following day. |
| **Resume Time** | When to resume the flow. |
| **Time Zone** | The time zone used to resume the flow. |