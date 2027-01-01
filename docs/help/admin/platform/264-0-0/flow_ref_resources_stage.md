---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21e4a16eab1f5b06b3396408a6d3fa94d2b03c7e4124e536859f24e463775d9e
title: Stage Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_resources_stage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_stage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53bfbfdadda13cce2e6d23912fa64c7a6c464b281b504593c2df275115e1d015
description: Stages represent the steps in your flow. To keep users informed about which stage they’re in and how far they’ve progressed in a flow, you can create stage resources and use a progress indicator.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Stage Resource

Stages represent the steps in your flow. To keep users informed about which stage they’re in and how far they’ve progressed in a flow, you can create stage resources and use a progress indicator.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note

The standard progress indicator requires Lightning runtime.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24%">
          <col style="width:76%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136829e68">
              <strong>Field</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136829e74">
              <strong>Description</strong>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136829e68 ">
              <strong class="uicontrol">Label</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136829e74 ">
              <p>A user-friendly label for the stage. Merge fields aren’t supported.</p>
              <p style="margin-bottom:0;">The label
                is what running users see in the standard progress indicator.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136829e68 ">
              <strong class="uicontrol">API Name</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136829e74 "><span>An API name can include underscores and alphanumeric
                characters without spaces. It must begin with a letter and can’t end with an
                underscore. It also can’t have two consecutive underscores.</span>
              <span>The requirement for uniqueness applies only to
                elements within the current flow. Two elements can have the same API name,
                provided they're used in different flows.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136829e68 ">
              <strong class="uicontrol">Description</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136829e74 ">Describes the stage and helps you differentiate this stage from other
              resources.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136829e68 ">
              <strong class="uicontrol">Order</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136829e74 ">
              <p>Required. Determines how to sort this stage among the other stages in the flow.
                The order must be unique among all other stages in the flow.</p>
              <p style="margin-bottom:0;">Stages are shown in
                the standard progress indicator in the order specified for each stage
                resource.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d136829e68 ">
              <strong class="uicontrol">Active by default</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d136829e74 ">Adds this stage to <code>{!$Flow.ActiveStages}</code> when a flow interview
              starts.</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)

Tip When ordering your stages, leave gaps between the numbers in case you later want to add a stage between two other stages. For example, if you use 10, 20, and 30 as the order, you can insert a stage 15 without updating the original stages.

#### See Also

- [Planning the Stages of Your Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_prep.htm&release=264.0.0&type=5 "Progress indicators show your flow stages to the running user. Before you start adding stages to your flow, plan for all the possible stages that you want your running users to see in a progress indicator.")
- [Control Which Stages Show in Your Progress Indicator](https://help.salesforce.com/s/articleView?id=platform.flow_build_stages_update.htm&release=264.0.0&type=5 "After you set up your flow's progress indicator, configure how stages appear as users move through the flow. Show the same stages throughout, add or remove stages based on the path the flow takes, or update the highlighted current stage between screens.")
- [Flow Stage and Standard Progress Indicator Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_stages.htm&release=264.0.0&type=5 "Before you add stages to your flow and use the standard progress indicator, keep these considerations in mind.")
- [Flow Resources](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources.htm&release=264.0.0&type=5 "Each resource represents a value that you can reference throughout the flow.")