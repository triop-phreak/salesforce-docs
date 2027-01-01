---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c3ed65602c26304c9b26fddb0d1f6d79404aa2ac0bf287e43a9ebc0f189aca2
title: Decision Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_decision.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_decision.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 121264fcdea8b3d0bb907ce9e3f80905a01db6ee3a27ba38c0f2fd85ee4a2cfd
description: Evaluate a set of conditions, and route users through the flow based on the outcomes of those conditions. This element performs the equivalent of an if-then statement.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Decision Element

Evaluate a set of conditions, and route users through the flow based on the outcomes of those conditions. This element performs the equivalent of an if-then statement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

See the Decision element in action in [Prevent Accidental Deletion of Closed-Won Opportunities Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_prevent_opp_deletion.htm&release=264.0.0&type=5 "This example creates a before-delete flow that blocks deletion of closed-won opportunities. It blocks deletions from the Salesforce app, Data Loader, or the API.") and [Create and Cancel Return Requests Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_manage_returns.htm&release=264.0.0&type=5 "This example helps reps manage return requests in one place. They can track why customers are returning products, keep product problem photos with each request, and cancel requests customers no longer want.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Flow Builder remembers your expand and collapse preferences for this element on the canvas. Your view is stored locally in your browser and persists between sessions on the same browser; this setting is specific to you and does not affect the view of other users. However, if you clear your browser's cookies and other site data, or switch to a different browser, your preferences reset to the default expanded view. Clearing cached images or files doesn't affect this setting.

 
| field | Description |
| --- | --- |
| **Label** | Identifies the name for this element on the canvas. |
| **API Name** | The requirement for uniqueness applies only to elements within the current flow. Two elements can have the same API name, provided they're used in different flows.An API name can include underscores and alphanumeric characters without spaces. It must begin with a letter and can’t end with an underscore. It also can’t have two consecutive underscores. |
| **Description** | A description of what the element does within the flow approval process. |

## Select Decision Logic

Select the method that the Decision element uses to determine which outcome to run.

 
| Method | Description |
| --- | --- |
| **Define Manually (Default)** | Define logic to evaluate explicitly defined data from your flow and determine which outcome runs. Outcomes for a Decision element with manually set conditions are evaluated in the order that they’re listed. Therefore, the order that you define your outcomes in can impact the outcome that the flow takes. |
| **Define with AI (Advanced)** | Write instructions for AI to dynamically evaluate data from your automation and determine which outcome runs. Outcomes for a Decision element with AI conditions are evaluated simultaneously. Therefore, the order that you define your outcomes in has no impact on the outcome that the flow takes. |

## Describe the Decision

This section is shown when you select Define with AI (Advanced).

 
| Field | Description |
| --- | --- |
| **Decision Instructions** | A description of what decision the element is making. Include resources from the flow to improve AI accuracy. |

## Outcomes for Define Manually (Default)

For each path that the flow can take, create an outcome. For each outcome, specify the conditions that must be met for the flow to take that path. To relabel the path that the flow takes if no outcome’s conditions are met, click **Default Outcome**. To see more outcome details, resize the panel.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.825311942959%">
          <col style="width:82.174688057041%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47837e250">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47837e253">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47837e250 "><strong class="uicontrol">Outcome Label</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47837e253 ">Identifies the connector for this outcome on the canvas. Click the connector
              to open and jump to this outcome's conditions in the panel. To rename the outcome
              without opening the panel, edit its label on the canvas.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47837e250 "><strong class="uicontrol">Outcome API Name</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47837e253 "><span>The requirement for uniqueness applies only to
                elements within the current flow. Two elements can have the same API name,
                provided they're used in different flows.</span><span>An API name can include underscores and alphanumeric
                characters without spaces. It must begin with a letter and can’t end with an
                underscore. It also can’t have two consecutive underscores.</span></td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47837e250 "><strong class="uicontrol">Condition Requirements to Execute Outcome</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47837e253 ">Determines whether the flow takes this outcome’s path. Sets logic and
              conditions for each outcome that determine if the flow follows its path.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d47837e250 "><strong class="uicontrol">When to Execute Outcome</strong></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d47837e253 ">
              <p>Available on record-triggered flows. Determines whether this outcome’s path is
                taken, based on whether the triggering record is updated to meet the condition
                requirements. For example, the opportunity update that triggered the flow to run
                changed its stage to Closed Won from any value that isn’t Closed Won. </p>
              <p style="margin-bottom:0;">This option
                checks if the triggering record didn't previously meet the condition requirements
                and if the $Record variable now meets the condition requirements. If your flow
                changes any of the $Record variable’s fields before it runs the configured
                Decision element, the Decision checks if the $Record’s new field values now meet
                the condition requirements.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example

Using a Decision element, determine whether to:

- Give customers a return shipping address or instructions on how to resolve the problem when an item is determined to be faulty.
- Offer a customer a loan based on the results of a credit scoring formula.
- Inform sales leaders when an opportunity’s stage is changed to Closed Won.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_tip.png)

Tip Configure your flow so that it does different things based on what a user selects for a Picklist screen component. To do so, add a decision after the screen to create the branches of the flow based on the choices available in the picklist. Then you can represent each choice in your decision and connect it to a branch of your flow.

## Outcomes for Define with AI (Advanced)

For each path that the flow run can take, create an outcome. For each outcome, enter information that tells AI when to take the outcome. To relabel the path to take if AI determines that no conditions are met, click **Default Outcome**. To see more outcome details, resize the panel.

 
| Field | Description |
| --- | --- |
| **Outcome Label** | Identifies the connector for this outcome on the canvas. Click the connector to open and jump to this outcome's conditions in the panel. To rename the outcome without opening the panel, edit its label on the canvas. |
| **Outcome API Name** | The requirement for uniqueness applies only to elements within the current flow. Two elements can have the same API name, provided they're used in different flows.An API name can include underscores and alphanumeric characters without spaces. It must begin with a letter and can’t end with an underscore. It also can’t have two consecutive underscores. |
| **Outcome Instructions** | An explanation that tells AI when to take the outcome. Include resources from the flow to improve AI accuracy. |

## Usage for Manual Conditions

When a Decision element offers two possible outcomes, the default outcome is only followed if the conditions for the first outcome aren’t met.

If a Decision element has more than two possible outcomes, the system evaluates them in the order they’re listed. For each outcome:

- Its conditions are checked.
- If the conditions are true, the path associated with that outcome is run.
- If the conditions are false, the system moves on to evaluate the conditions of the next outcome in the list.

If none of the defined outcome conditions are met, then the default outcome path runs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note When you reference an outcome's value in a downstream element that value is set only if the outcome is evaluated and its conditions are met. Because outcomes are evaluated in order and evaluation stops at the first outcome whose conditions are met, outcomes that come after aren't evaluated and their values are null. The default outcome doesn't have a value because it isn't evaluated against conditions. It runs only when no other outcome's conditions are met.

## Usage for AI Conditions

AI Decision isn't supported for Marketing Cloud flows or record-triggered flows.

At run-time, the decision instructions are combined with all outcome instructions, and AI determines which outcome to take. Because AI evaluates all conditions simultaneously, the order that you define your outcomes in has no impact on the outcome that the flow takes. The sequential evaluation behavior described for manual conditions doesn't apply to AI Decision.

#### See Also

- [Flow Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements.htm&release=264.0.0&type=5 "An element represents an action that the flow can run. Examples include reading or writing Salesforce data, displaying information and collecting data from flow users, running business logic, or manipulating data.")
- [Define Conditions in a Decision or Wait Element](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_conditions.htm&release=264.0.0&type=5 "Control when a flow takes a specific decision outcome or waits for a specific resume event.")
- [Flow Operators in Decision, Wait, and Collection Filter Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_operators_condition.htm&release=264.0.0&type=5 "Use condition operators to verify the value of a selected resource. Use conditions in Decision, Wait, and Collection Filter elements.")
- [Move and Connect Elements to Change a Flow Route](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_route_add.htm&release=264.0.0&type=5 "Identify which elements the flow runs and in what order by connecting the elements on your canvas together. To change the run order, move elements and add or remove connectors.")