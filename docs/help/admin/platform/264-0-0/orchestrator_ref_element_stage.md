---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18e31d770de9579a4a8edd0d4086718c2d336f308b91fbc53cdbd47337f4244d
title: Stage Flow Orchestration Resource
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/orchestrator_ref_element_stage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_element_stage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52e39ffcfbbe0357b2119df215dfb8e9fa8d9a5bc63b15491d340a15f2b4ae54
description: Group a series of related steps in an orchestration.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Stage Flow Orchestration Resource

Group a series of related steps in an orchestration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_orchestrator_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Orchestration.">View supported editions for Flow Orchestration.</a></td></tr></tbody></table>

Stages run sequentially, one stage at a time, and contain steps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note The Stage element in Flow Orchestration isn't related to the Stage resource in flows.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.825311942959%">
          <col style="width:82.174688057041%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d241740e66">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d241740e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e66 "><samp class="parmname">Label</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e69 ">Identifies the name for this stage on the canvas.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e66 "><samp class="parmname">API Name</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e69 "><span>The requirement for uniqueness applies only
                to elements and resources within the current orchestration. Two items can have
                the same API name, provided they're used in different orchestrations.</span><span>An API name can include underscores and alphanumeric
                characters without spaces. It must begin with a letter and can’t end with an
                underscore. It also can’t have two consecutive underscores.</span></td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e66 "><samp class="parmname">Set Exit Condition</samp></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e69 ">
              <p>Determines when a stage can be considered complete.</p>
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">When all steps have been marked Completed, the stage is marked
                  Completed</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The stage is marked as completed and the orchestration moves to the next
                  element when every step in a stage is marked as completed.</dd>


                <dt style="font-weight:bold;padding-top:.25rem;">When the specified evaluation flow returns True, the stage is marked
                  Completed</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">The orchestration runs a specified evaluation flow to determine if the stage
                  can be marked complete. The orchestration doesn’t mark the stage complete and
                  move to the next element until the specified evaluation flow’s
                  <samp class="parmname">isOrchestrationConditionMet</samp> output variable returns
                  true.
                </dd>

              </dl>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d241740e153">Stage run Status</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d241740e156">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e153 ">In Progress</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e156 ">The stage was started.</td>

        </tr>
        <tr class="">
          <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e153 ">Completed</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e156 ">
            <ul>
              <li>The stage was completed, and the orchestration was completed.</li>

              <li>The stage was completed, and the orchestration is in progress.</li>

              <li>The stage was completed, and the orchestration was canceled.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e153 ">Suspended</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e156 ">The stage was in-progress when the orchestration was manually
            suspended.</td>

        </tr>
        <tr class="">
          <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e153 ">Canceled</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e156 ">The stage was in progress when the orchestration was canceled.</td>

        </tr>
        <tr class="">
          <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e153 ">Discontinued</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e156 ">The stage was in progress when the orchestration encountered an error.</td>

        </tr>
        <tr class="">
          <td data-label="Stage run Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e153 ">Error</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d241740e156 ">
            <ul>
              <li>The stage encountered an error.</li>

              <li>A background step within the stage encountered an error.</li>

              <li>An autolaunched flow called by a background step within the stage encountered
                an error.</li>

              <li>The stage was in progress when an interactive step within the stage
                encountered an error.</li>

              <li>The stage was in progress when a screen flow associated with an interactive
                step within the stage encountered an error.</li>

              <li>The stage was in progress when a MuleSoft step within the stage encountered an
                error.</li>

              <li>The stage was in progress when a MuleSoft action associated with a MuleSoft
                step within the stage encountered an error.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>