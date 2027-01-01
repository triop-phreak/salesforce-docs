---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ad40b193302d8ebfda9f1afa6caa75142ef246fba5238e869c7e466585e6a9a
title: Flow Stage and Standard Progress Indicator Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_considerations_design_stages.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_stages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 435960833fff008fd627e9bf884956e716761a99298b680e9bf25906e64e05dd
description: Before you add stages to your flow and use the standard progress indicator, keep these considerations in mind.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Stage and Standard Progress Indicator Considerations

Before you add stages to your flow and use the standard progress indicator, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

The standard progress indicator requires Lightning runtime.

## Stage References

- When a stage merge field is used in a Display Text component value or in the label of a Checkbox, Checkbox Group, Choice Lookup, Currency, Date, Date & Time, Long Text Area, Multi-Select Picklist, Number, Password, Picklist, Radio Buttons, or Text screen component, the stage merge field resolves to the stage’s label. Everywhere else, a stage merge field resolves to the stage's fully qualified name: namespace.flowName:stageName or flowName:stageName.
- Whenever possible, use the stage merge field to refer to stages, such as `{!myStage}`.
- When you reference a stage in a subflow, use the fully qualified name.
- When debugging your flow, if you use a stage merge field in a Display Text component value or in the label of a Checkbox, Checkbox Group, Choice Lookup, Currency, Date, Date & Time, Long Text Area, Multi-Select Picklist, Number, Password, Picklist, Radio Buttons, or Text screen component, the merge field value isn't updated in the debugger.

## Default Active Stages

When you mark a stage resource Active by Default, the flow automatically sets values for the global variables. Use this setting when a stage applies to every path of the flow.

At run time, the default active stages are sorted in ascending order. How the flow uses the default active stages to update `$Flow.ActiveStages` and `$Flow.CurrentStage` depends on whether the flow is a parent flow or a referenced flow.

## Stages in Parent Flows

The default active stages are added to `$Flow.ActiveStages` in ascending order. `$Flow.CurrentStage` is set to the default active stage with the lowest order.

When a flow references two flows, one with stages and one without, configure the flow with stages so that it sets the value for `$Flow.ActiveStage` to null at the end of the flow. Then set the value for `$Flow.CurrentStage` to stage 1 at the start of the flow.

## Stages in Referenced Flows

The default active stages are inserted in `$Flow.ActiveStages` in ascending order. `$Flow.CurrentStage` isn’t automatically updated.

- When `$Flow.CurrentStage` is included in `$Flow.ActiveStages`, the default active stages are inserted in `$Flow.ActiveStages` after `$Flow.CurrentStage`.
    
    For example, Flow1 sets `$Flow.ActiveStages` to “1, 2, 3, 4” and `$Flow.CurrentStage` to “3.” It then uses a Subflow element to call Flow2. Flow2’s default active stages are “A, B, C.” When Flow2 starts, `$Flow.ActiveStages` becomes “1, 2, 3, A, B, C, 4.” `$Flow.CurrentStage` is still “3.”
- When `$Flow.CurrentStage` isn’t included in `$Flow.ActiveStages`, the default active stages are added to the end of `$Flow.ActiveStages`.
    
    For example, Flow1 sets `$Flow.ActiveStages` to “1, 2, 3, 4” and doesn’t set `$Flow.CurrentStage`. It then uses a Subflow element to call Flow2. Flow2’s default active stages are “A, B, C.” When Flow2 starts, `$Flow.ActiveStages` becomes “1, 2, 3, 4, A, B, C.” `$Flow.CurrentStage` remains unset.
- When `$Flow.CurrentStage` is duplicated in `$Flow.ActiveStages`, the default active stages are appended after the first occurrence.
    
    For example, Flow1 sets `$Flow.ActiveStages` to “1, 2, 2, 3, 4” and `$Flow.CurrentStage` to “2.” It then uses a Subflow element to call Flow2. Flow2’s default active stages are “A, B, C.” When Flow2 starts, `$Flow.ActiveStages` becomes “1, 2, A, B, C, 2, 3, 4.” `$Flow.CurrentStage` remains “2.”

## Other Stage Considerations

- When a screen element loads, if a stage is associated with it, the flow checks the `$Flow.ActiveStages` global variable to see if the associated stage is in there. If it isn’t, the flow adds the associated stage to the end of the `$Flow.ActiveStages` global variable.
- The flow error email doesn’t specify the values of `$Flow.ActiveStages` and `$Flow.CurrentStage` at the start of an interview. To confirm what the initial values are, add temporary elements to display the initial values, such as a Screen element with a Display Text screen component.

## Standard Progress Indicator Considerations

- The standard progress indicator is enabled by default in new flows. For existing flows, enable the standard progress indicator.
- If the standard progress indicator is enabled, but your flow doesn’t have any stages, the progress indicator doesn't show up on your screens at run time.
- In the screen element editing window, the stages shown in the progress indicator preview are sample stages and aren’t actual stages in your flow.
- The standard progress indicator isn’t supported in Field Service Mobile flows or Salesforce Scheduler flows.
- The standard progress indicator isn’t supported if the flow is implemented in the Actions & Recommendations Lightning page component.
- Progress indicators in footers aren’t supported on screens smaller than 624 pixels. To use a progress indicator on a smaller screen, such as a mobile device, add the progress indicator to the top of the screen.
- Progress indicators with the path style show as the simple style on small screens or in a small column on a Lightning page.
- The standard progress indicator can show a maximum of 20 stages. We recommend 7 or fewer stages for the best user experience.

#### See Also

- [Showing Users Their Progress in a Screen Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages.htm&release=264.0.0&type=5 "Keep your users informed about which stage they’re in and how far they’ve progressed in a screen flow. Create stages to designate steps in the flow, and use a progress indicator to show all the stages and highlight the stage that the user is in.")
- [Stage Resource](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_stage.htm&release=264.0.0&type=5 "Stages represent the steps in your flow. To keep users informed about which stage they’re in and how far they’ve progressed in a flow, you can create stage resources and use a progress indicator.")