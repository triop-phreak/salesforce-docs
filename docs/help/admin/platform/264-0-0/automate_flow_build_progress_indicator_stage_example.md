---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1ca20b1deb998e17bf398de9d7c4902bb0e31cd896c54cf6c960f39302d6706
title: Show Screen Flow Stages in a Progress Indicator Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_progress_indicator_stage_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_progress_indicator_stage_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cd33004e5f22a8c305a4b722d69f417544b9e310668921550c828f006bb3095
description: This example creates a custom progress indicator stage that guides users through a multi-step process. By creating clear stages and assigning them to screen elements, you can enhance user experience and ensure that users understand their progress and next steps.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Show Screen Flow Stages in a Progress Indicator Example

This example creates a custom progress indicator stage that guides users through a multi-step process. By creating clear stages and assigning them to screen elements, you can enhance user experience and ensure that users understand their progress and next steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

Progress indicators require Lightning runtime.

#### See Also

- [Showing Users Their Progress in a Screen Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages.htm&release=264.0.0&type=5 "Keep your users informed about which stage they’re in and how far they’ve progressed in a screen flow. Create stages to designate steps in the flow, and use a progress indicator to show all the stages and highlight the stage that the user is in.")
- [Flow Stage and Standard Progress Indicator Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_stages.htm&release=264.0.0&type=5 "Before you add stages to your flow and use the standard progress indicator, keep these considerations in mind.")

## Plan the Stages in the Flow

1. Determine how many stages to create. You want each screen to show as a different step. You have 4 screens, so create 4 stages.
2. Determine what you want to call the stages since their labels are shown in the progress indicator. You decide to label the stages the same as the screens: Contact Info, Order Info, Billing Details, and Order Confirmation.
3. Determine the order of the stages. You want the customer to enter their contact information, then the order information, then their billing details, and then show the confirmation at the end. Here's the stage order: Stage 1: Contact Info, Stage 2: Order Info, Stage 3: Billing Details, Stage 4: Order Confirmation.
4. Determine which stages you want to show in the progress indicator when the flow starts. You want all of the stages to show in the progress indicator the entire time the flow is running. So, set all of the stages to active by default.

For more information, see [Planning the Stages of Your Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_prep.htm&release=264.0.0&type=5 "Progress indicators show your flow stages to the running user. Before you start adding stages to your flow, plan for all the possible stages that you want your running users to see in a progress indicator.").

## Create the Flow Stages

1. In your screen flow in Flow Builder, open Toolbox.
2. Click **New Resource**.
3. For Resource Type, select **Stage**.
4. For Label, enter Contact Info.
5. For API Name, enter Contact\_Info\_Stage.
6. For Order, enter 10.
    
    If it's possible that stages might be added in the future, use order numbers with numbers between them so you don't have to reorder all the stages if you add a new stage. For example, 10, 20, 30, 40 instead of 1, 2, 3, 4.
7. Select **Active by default**.
8. Click **Done**.
9. Complete steps 1 through 7 for the next 3 stages so the stage resources are set up like this.

   
| Label | API Name | Order | Active By Default |
| --- | --- | --- | --- |
| Contact Info | Contact\_Info\_Stage | 10 | Selected |
| Order Info | Order\_Info\_Stage | 20 | Selected |
| Billing Details | Billing\_Details\_Stage | 30 | Selected |
| Order Confirmation | Order\_Confirmation\_Stage | 40 | Selected |

![Create stage resource window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_stage_create.png)

For more information, see [Create Flow Stages](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_define.htm&release=264.0.0&type=5 "After you plan the stages for each path of your flow, configure the stages so that they show up in a progress indicator on your flow’s screen elements that your users can see.").

## Set Up the Standard Progress Indicator

1. In your screen flow in Flow Builder, open the flow's version properties by clicking ![Flow properties panel gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_build_flow_properties_panel_gear.png).
2. Expand the Advanced section.
3. Select **Show a progress indicator on screen elements**.
4. For Progress Indicator Type, select **Path: Top of Screen**.
5. Click **Done**.

![Flow version properties panel with progress indicator enabled and path: top of screen selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_build_progress_indicator_enable.png)

For more information, see [Set Up a Progress Indicator for Your Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_visual.htm&release=264.0.0&type=5 "Progress indicators show users where they are in flows. Use the standard progress indicator for a quick setup, or build a custom component for a tailored experience. To get started, turn on the progress indicator for a screen flow.").

## Assign Your Stages to Screen Elements

Assign a stage to each screen element so the correct stage is highlighted in the progress indicator when the running user reaches each screen.

1. In your screen flow in Flow Builder, open the Contact Info screen element.
2. Click the screen element's header to show the screen properties.
3. For Stage, select **Contact Info** (API name: Contact\_Info\_Stage).
4. Click **Done**.
5. Complete steps 1 through 3 for the next 3 screen elements so the stages are assigned to these screen elements.

  
| Screen Element Label | Stage Label | Stage API Name |
| --- | --- | --- |
| Contact Info | Contact Info | Contact\_Info\_stage |
| Order Info | Order Info | Order\_Info\_Stage |
| Billing Details | Billing Details | Billing\_Details\_Stage |
| Order Confirmation | Order Confirmation | Order\_Confirmation\_Stage |

![Screen properties with Stage field highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_build_stage_assign_to_screen.png)

For more information, see [Control Which Stages Show in Your Progress Indicator](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_update.htm&release=264.0.0&type=5 "After you set up your flow's progress indicator, configure how stages appear as users move through the flow. Show the same stages throughout, add or remove stages based on the path the flow takes, or update the highlighted current stage between screens.").

The progress indicator is set up and ready to guide your users through their order process.

![Screen flow progress indicator set up and showing at run time](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_progress_indicator_set_up.png)