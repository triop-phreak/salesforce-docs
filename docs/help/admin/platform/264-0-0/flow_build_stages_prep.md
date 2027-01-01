---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 052759cce8e783a799c55fef6e805e4fdcdacce1862893d530995f85b6a7a181
title: Planning the Stages of Your Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_stages_prep.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_prep.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ac5034ddb4cdde2f4d27844e31943d902808f63641362f4662176f341f73389
description: Progress indicators show your flow stages to the running user. Before you start adding stages to your flow, plan for all the possible stages that you want your running users to see in a progress indicator.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Planning the Stages of Your Flow

Progress indicators show your flow stages to the running user. Before you start adding stages to your flow, plan for all the possible stages that you want your running users to see in a progress indicator.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

Progress indicators require Lightning runtime.

## Determine the Possible Flow Stages

Figure out all the stages that the running user can go through while running the flow, accounting for all flow paths. Consider what stages you want to appear in the progress indicator and when.

For example, if you have a Decision element in your flow and you want the user to go through different stages depending on the decision outcomes, include all stages for every decision outcome.

## Determine the Order to Show the Stages

Standard progress indicators show the active flow stages in the order that you set them in on each stage resource. If you have different stages depending on what path the user takes in your flow, order the stages in the correct order, no matter what path the flow takes. The order numbering can be nonsequential as long as it’s in ascending order as you go through the flow. For example, one flow path can have this stage order: 1, 2, 3, 7. And the other flow path can have this order: 1, 4, 5, 6, 7.

## Identify Which Stages Are Active by Default

Standard progress indicators and most custom progress indicators show all active flow stages.

If your screen flow is simple with one path, set all your stages to Active by default and order the stages in sequential order. For example, 1, 2, 3, 4, 5.

If your screen flow has multiple paths, plan for when you want specific stages to be active and show up in the progress indicator. Also, plan for when you want specific stages to be removed from the progress indicator. If you don’t want a stage to show up in the progress indicator when the flow starts, don’t set it to active by default.

For the next step in the stage and progress indicator set up process, see [Create Flow Stages](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_define.htm&release=264.0.0&type=5 "After you plan the stages for each path of your flow, configure the stages so that they show up in a progress indicator on your flow’s screen elements that your users can see.").

#### See Also

- [Create Flow Stages](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_define.htm&release=264.0.0&type=5 "After you plan the stages for each path of your flow, configure the stages so that they show up in a progress indicator on your flow’s screen elements that your users can see.")
- [Show Screen Flow Stages in a Progress Indicator Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_progress_indicator_stage_example.htm&release=264.0.0&type=5 "This example creates a custom progress indicator stage that guides users through a multi-step process. By creating clear stages and assigning them to screen elements, you can enhance user experience and ensure that users understand their progress and next steps.")
- [Flow Stage and Standard Progress Indicator Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_stages.htm&release=264.0.0&type=5 "Before you add stages to your flow and use the standard progress indicator, keep these considerations in mind.")