---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 348b200194b5d34bd24af8bc2f7b87c45e73e9fe88393825a804e7e16e7d6906
title: Stage Flow Approval Processes Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_ref_element_stage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_ref_element_stage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de4aa8922873d840004ea76a760107b29f58f0ebf768aaef39fbee7c32bd9e63
description: Group a series of related steps in a flow approval process.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Stage Flow Approval Processes Resource

Group a series of related steps in a flow approval process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

Stages run sequentially, one stage at a time, and contain steps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note The Stage element in Flow Approval Processes isn't related to the Stage resource in flows.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:15.1285930408472%">
          <col style="width:15.1285930408472%">
          <col style="width:69.7428139183056%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d266431e68">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d266431e71">Section</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d266431e74">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e68 "><strong class="uicontrol">Label</strong></td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e71 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e74 ">Identifies the name for this stage on the canvas.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e68 "><strong class="uicontrol">API Name</strong></td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e71 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e74 "><span>The requirement for uniqueness applies
                only to elements and resources within the current flow approval process. Two
                items can have the same API name, provided they're used in different flow
                approval processes.</span><span>An API name can include underscores and
                alphanumeric characters without spaces. It must begin with a letter and can't
                end with an underscore. It also can't have two consecutive
                underscores.</span></td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e68 "><strong class="uicontrol">Description</strong></td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e71 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e74 ">Helps you remember what this element does. <span>When editing an element,
                appears after you click <span style="vertical-align:text-bottom;display:inline-block;"><img style="height:16px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/resources-global/_corporate/images/pencil.png" alt="pencil icon"></span>.</span></td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e68 "><strong class="uicontrol">Condition</strong></td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e71 "><strong class="uicontrol">Select When to Complete the Stage</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e74 ">
              <p>Determines when a stage can be considered as completed.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">When all steps have been marked Completed, the stage is marked
                  Completed</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The stage is marked as completed and the flow approval process moves to the
                  next element when every step in a stage is marked as completed.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">When the specified requirements are met, the stage is marked Completed</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The stage is marked as completed and the flow approval process moves to the
                  next element when the specified requirements are met. </dd>


                <dt style="font-weight:bold;padding-top:.25rem;">When the specified evaluation flow returns True, the stage is marked
                  Completed</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The flow approval process runs a specified evaluation flow to determine if
                  the stage can be marked as completed. The flow approval process doesn’t mark
                  the stage as completed and move to the next element until the specified
                  evaluation flow’s <samp class="parmname">isOrchestrationConditionMet</samp> output
                  variable returns true.</dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e68 "><strong class="uicontrol">Requirements to Complete Stage</strong></td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e71 "><strong class="uicontrol">Select When to Complete the Stage</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e74 ">
              <p>Determines the logic that evaluates whether the stage can be completed.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">All Requirements Are Met (AND)</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">All specified requirements must be met for the stage to be completed.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">Any Requirement Is Met (OR)</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Any of the specified requirements can be met for the stage to be
                  completed</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">Custom Logic Is Met </dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The specified requirement logic must be met for the stage to be
                  completed.</dd>

              </dl>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e68 "><strong class="uicontrol">Requirement Logic</strong></td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e71 "><strong class="uicontrol">Select When to Complete the Stage</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e74 ">
              <p>Define custom logic with parentheses, AND, OR, or NOT. Available when</p>
              <ul>
                <li><strong class="uicontrol">Condition</strong> is set to <strong class="uicontrol">When the specified
                    requirements are met, the stage is marked Completed</strong>.</li>

                <li><strong class="uicontrol">Requirements to Complete Stage</strong> is set to
                  <strong class="uicontrol">Custom Logic Is Met</strong>.
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e68 "><strong class="uicontrol">Resource</strong></td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e71 "><strong class="uicontrol">Select When to Complete the Stage</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e74 ">The resource evaluated by this requirement. Available when
              <strong class="uicontrol">Condition</strong> is set to <strong class="uicontrol">When the specified
                requirements are met, the stage is marked Completed</strong>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e68 "><strong class="uicontrol">Operator</strong></td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e71 "><strong class="uicontrol">Select When to Complete the Stage</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e74 ">The operator to use to evaluate the resource. Available when
              <strong class="uicontrol">Condition</strong> is set to <strong class="uicontrol">When the specified
                requirements are met, the stage is marked Completed</strong>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e68 "><strong class="uicontrol">Value</strong></td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e71 "><strong class="uicontrol">Select When to Complete the Stage</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e74 ">The value to compare the specified resource to, using the specified operator.
              <strong class="uicontrol">Resource</strong> and <strong class="uicontrol">Value</strong> must have
              compatible data types. Available when <strong class="uicontrol">Condition</strong> is set to
              <strong class="uicontrol">When the specified requirements are met, the stage is marked
                Completed</strong>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e68 "><strong class="uicontrol">Evaluation Flow</strong></td>

            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e71 "><strong class="uicontrol">Select When to Complete the Stage</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e74 ">The name of an evaluation flow that contains an output variable named
              <code>isOrchestrationConditionMet</code> that returns True when its criteria
              are met. Available when <strong class="uicontrol">Condition</strong> is set to <strong class="uicontrol">When
                the specified evaluation flow returns True, the stage is marked
                Completed</strong>.
            </td>

          </tr>
        </tbody>
      </table>

## Stage Status

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d266431e360">Stage run Status</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d266431e363">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e360 ">In Progress</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e363 ">The stage was started.</td>

        </tr>
        <tr class="">
          <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e360 ">Completed</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e363 ">The stage met its exit conditions.</td>

        </tr>
        <tr class="">
          <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e360 ">Canceled</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e363 ">The stage was in progress when the parent approval submission associated with
            the orchestration run was canceled.</td>

        </tr>
        <tr class="">
          <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e360 ">Discontinued</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e363 ">The stage was in progress when the orchestration run associated with the parent
            approval submission encountered an error.</td>

        </tr>
        <tr class="">
          <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e360 ">Error</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d266431e363 ">
            <ul>
              <li>The stage encountered an error.</li>

              <li>The stage was in progress when an approval step within the stage encountered
                an error.</li>

              <li>The stage was in progress when a screen flow associated with an approval step
                within the stage encountered an error.</li>

              <li>A background step within the stage encountered an error.</li>

              <li>An autolaunched flow called by a background step within the stage encountered
                an error.</li>

              <li>An evaluation flow called by a stage or step encountered an error.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>