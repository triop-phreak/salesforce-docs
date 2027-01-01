---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4a876a46b45d1a788f904ae05d05ea98a9aa20d742f4228950a17887a1766f0
title: Create Flow Stages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_stages_define.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_define.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17d36022421e25252c00553026f282db77cb191fa296d58db81be15a53fc06c3
description: After you plan the stages for each path of your flow, configure the stages so that they show up in a progress indicator on your flow’s screen elements that your users can see.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create Flow Stages

After you plan the stages for each path of your flow, configure the stages so that they show up in a progress indicator on your flow’s screen elements that your users can see.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d333409e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d333409e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d333409e59 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Progress indicators require Lightning runtime.

1. In a screen flow in Flow Builder, open Toolbox.
2. Click **New Resource**.
3. For Resource Type, select **Stage**.
4. Enter the stage’s label and API name.
    
    The label is what’s shown in the standard progress indicator.
5. For Order, specify where you want the stage to show in the progress indicator. For example, if you want the stage to be the first stage shown, enter 1.
6. If you want the stage to show in the standard progress indicator, select **Active by default**.
    
    Only active stages show in the standard progress indicator.

For the next step in the stage and progress indicator set up process, see [Set Up a Progress Indicator for Your Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_visual.htm&release=264.0.0&type=5 "Progress indicators show users where they are in flows. Use the standard progress indicator for a quick setup, or build a custom component for a tailored experience. To get started, turn on the progress indicator for a screen flow.")

#### See Also

- [Set Up a Progress Indicator for Your Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_visual.htm&release=264.0.0&type=5 "Progress indicators show users where they are in flows. Use the standard progress indicator for a quick setup, or build a custom component for a tailored experience. To get started, turn on the progress indicator for a screen flow.")
- [Show Screen Flow Stages in a Progress Indicator Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_progress_indicator_stage_example.htm&release=264.0.0&type=5 "This example creates a custom progress indicator stage that guides users through a multi-step process. By creating clear stages and assigning them to screen elements, you can enhance user experience and ensure that users understand their progress and next steps.")
- [Stage Resource](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_stage.htm&release=264.0.0&type=5 "Stages represent the steps in your flow. To keep users informed about which stage they’re in and how far they’ve progressed in a flow, you can create stage resources and use a progress indicator.")
- [Flow Stage and Standard Progress Indicator Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_stages.htm&release=264.0.0&type=5 "Before you add stages to your flow and use the standard progress indicator, keep these considerations in mind.")