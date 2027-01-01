---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 966a870a56602d43b67b395833f9496c3b69ad3ced8eb4135985cab4db1ad986
title: Showing Users Their Progress in a Screen Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_stages.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_stages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd24c6254134ad2be10a8741492a5955db1d8ffad3e24e4f76017da1df4e0711
description: Keep your users informed about which stage they’re in and how far they’ve progressed in a screen flow. Create stages to designate steps in the flow, and use a progress indicator to show all the stages and highlight the stage that the user is in.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Showing Users Their Progress in a Screen Flow

Keep your users informed about which stage they’re in and how far they’ve progressed in a screen flow. Create stages to designate steps in the flow, and use a progress indicator to show all the stages and highlight the stage that the user is in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note The standard progress indicator requires Lightning runtime.

![Path-type progress indicator](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_build_progress_indicator.png)

To set up flow stages and a progress indicator, complete these steps.

- **[Planning the Stages of Your Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_prep.htm&release=264.0.0&type=5)**  
    Progress indicators show your flow stages to the running user. Before you start adding stages to your flow, plan for all the possible stages that you want your running users to see in a progress indicator.
- **[Create Flow Stages](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_define.htm&release=264.0.0&type=5)**  
    After you plan the stages for each path of your flow, configure the stages so that they show up in a progress indicator on your flow’s screen elements that your users can see.
- **[Set Up a Progress Indicator for Your Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_visual.htm&release=264.0.0&type=5)**  
    Progress indicators show users where they are in flows. Use the standard progress indicator for a quick setup, or build a custom component for a tailored experience. To get started, turn on the progress indicator for a screen flow.
- **[Control Which Stages Show in Your Progress Indicator](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_update.htm&release=264.0.0&type=5)**  
    After you set up your flow's progress indicator, configure how stages appear as users move through the flow. Show the same stages throughout, add or remove stages based on the path the flow takes, or update the highlighted current stage between screens.
- **[Show Screen Flow Stages in a Progress Indicator Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_progress_indicator_stage_example.htm&release=264.0.0&type=5)**  
    This example creates a custom progress indicator stage that guides users through a multi-step process. By creating clear stages and assigning them to screen elements, you can enhance user experience and ensure that users understand their progress and next steps.
- **[Flow Stage and Standard Progress Indicator Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_stages.htm&release=264.0.0&type=5)**  
    Before you add stages to your flow and use the standard progress indicator, keep these considerations in mind.

#### See Also

- [Stage Resource](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_stage.htm&release=264.0.0&type=5 "Stages represent the steps in your flow. To keep users informed about which stage they’re in and how far they’ve progressed in a flow, you can create stage resources and use a progress indicator.")