---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54622e8e4a1c188d4d3282694f15fa1d34adcd1d9f947de39545763b1b4f41ce
title: Business Process Changes in an Orchestration Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_changing_a_business_process_in_an_orchestration_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_changing_a_business_process_in_an_orchestration_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36d25d5d3863dfe1aa9698a31e3bc4837cecf186ec9afaa26529bc8ea52103cf
description: When you roll out a phased implementation of Dynamic Revenue Orchestrator, each rollout phase can change a business process or require multiple configurations of it to coexist.
products:
  - Revenue Cloud
release: "264"
---
# Business Process Changes in an Orchestration Plan

When you roll out a phased implementation of Dynamic Revenue Orchestrator, each rollout phase can change a business process or require multiple configurations of it to coexist.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

A condition is a rule that checks an attribute of the order, product, or account and determines whether a step, step group, or scenario applies. The attribute you select determines how the condition behaves: use a date-based condition for a single cutover across all orders, a product-attribute condition for logic that varies by service type, an account-attribute condition for pilots or specific segments, an order-value condition for risk-based workflows, and a business-milestone condition that applies when an order or fulfillment event occurs. Combine conditions when a change depends on more than one factor. For more on building conditions, see [Understand Execution Conditions for Order Fulfillment](https://help.salesforce.com/s/articleView?id=ind.dro_conditions_in_dynamic_revenue_orchestrator.htm&release=264.0.0&type=5 "Create conditions to control when a fulfillment step, step group, scenario, or a task assignment rule applies.").

Whenever you need to replace, add, or change a business process in an orchestration plan during a rollout phase, don't edit the active configuration in place. Long-running orders are often still in-flight when the next rollout phase happens, and editing in place can disrupt them. Instead, apply a condition to each change and, where the change is significant, run the old and new configurations in parallel.

Legacy configurations then retire naturally as their orders finish. Allow time for sandbox testing, documentation updates, and customer notification when a change affects service levels, and give more lead time for larger changes, such as replacing a business process or introducing a new scenario.

The following patterns are recommendations you can adapt to your own rollout, not the only way to make these changes. For each, model the change so that it applies to new orders without disrupting orders that are already running. A single rollout phase can combine more than one of these changes—choose the combination that fits the business scenario and the types of orders in-flight so that risk stays minimal.

Replace an existing business process

Deploy the replacement as a new step group or scenario and route new orders to it with a condition. Keep the existing step group in place for orders that already use it, and retire it after those orders complete.

Add a new business process

Add a new step group (or a new step for an external callout) and link it to a scenario with a condition so that it qualifies only for the orders that need it. Orders already in flight aren't affected.

Change how a business process runs, such as manual to automated

Model the new execution as a new step definition or a new scenario controlled by a condition, rather than editing the running step in place. New orders use the automated path, and in-flight orders complete with the process they started on.

Change part of a business process

Apply conditions to the specific steps that change, so that only qualifying orders pick up the new behavior. The conditions suppress the old steps for new orders instead of deleting them while in-flight orders still reference them.

Replace the fulfillment system behind a business process

When the change replaces an entire downstream or backend system, choose the level of isolation. If the same technical product still applies, route new orders to a different scenario or step group, as when replacing a business process. If the fulfillment logic must be fully separate—for example, because in-flight orders need to keep being amended or canceled against the old system until they complete—route to a different technical product instead, using an execution rule based on a product or order attribute. For how execution rules select a technical product, see [Decomposition Relationship Types](https://help.salesforce.com/s/articleView?id=ind.dro_decomposition_relationship_types.htm&release=264.0.0&type=5 "Dynamic Revenue Orchestrator (DRO) supports one-to-one, one-to-many, many-to-one, and many-to-many decomposition relationships."). To configure the condition behind an execution rule, see [Define Execution Rules for a Decomposition Rule](https://help.salesforce.com/s/articleView?id=ind.dro_define_conditions_for_a_decomposition_rule.htm&release=264.0.0&type=5 "To apply logic that determines when a specific decomposition rule runs, define execution rules that specify the conditions for the rule. By default, products decompose into fulfillment line items independent of execution rules.").

For example, here's how the "Change part of a business process" pattern looks when the change is inserting a new, conditionally run step into an existing process:

![An orchestration plan with existing steps Validate Order and Reserve Inventory, followed by Ship Order. A new step, Verify Export Compliance, is inserted between Reserve Inventory and Ship Order. A condition based on an international-shipping attribute controls the new step, so it runs only for qualifying orders, and orders already in-flight aren't affected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/revenue_dro_orchestration_flowchart.png)

## Choose How to Model a New or Replacement Business Process

When a pattern above introduces a new or replacement business process, decide whether to model it as a step group or a step. Your choice determines how easily you can change it again later.

As a fulfillment step definition group

Model a business process that runs entirely within Salesforce as a fulfillment step definition group, also called a step group. The step group holds the ordered steps of the process. A larger business process doesn't have to map to a single step group—multiple step groups can each represent a fragment of it. For more on defining step groups and steps in an orchestration plan, see [Define Orchestration Plan Components](https://help.salesforce.com/s/articleView?id=ind.dro_define_orchestration_components.htm&release=264.0.0&type=5 "Create and organize fulfillment steps, their dependencies, and fulfillment processes in fulfillment workspaces.").

As a step

Model a business process that calls a downstream or external fulfillment system as a single step within a step group, such as a callout step.

A fulfillment scenario links products to the step groups that run for an order. Group steps by lifecycle stage from the start—identify the steps that are common across products first, then split only the product-specific logic into separate step groups, and apply conditions at the scenario level when possible. This structure makes it easier to add logic paths later without refactoring.

## Maintain Multiple Configurations of a Business Process

A rollout phase often means that more than one configuration of the same business process must coexist for some period. Choose the coexistence model that fits how long the old and new configurations need to run together.

Coexist for the long term

Keep the parallel scenarios in place indefinitely, routed by durable conditions. Use this model when the business intends to keep both variants, for example, for different products or regions.

Coexist until orders on the old configuration complete

Suppress the old configuration for new orders with a condition and let running orders age out on it. After all orders that reference the old configuration complete, retire the old step group, steps, or scenario. Dynamic Revenue Orchestrator blocks this deletion while incomplete steps still reference the step group, steps, or scenario—don't force a metadata override to bypass the block, since it risks corrupting in-flight orders. Periodically check for suppressed steps and retired scenarios whose orders have all completed, and remove them. Plans with many conditions add processing latency and can approach platform limits, especially for high-scale orders. For specific limits, see [Dynamic Revenue Orchestrator Limits](https://help.salesforce.com/s/articleView?id=ind.dro_dynamic_revenue_orchestrator_limits.htm&release=264.0.0&type=5 "Order fulfillment processes are governed by limits on order submission, order line items, fulfillment order line items, and workspace usage. These limits differ for asynchronous and synchronous intake, and Dynamic Revenue Orchestrator responds in specific ways when the limits are exceeded.").

New configuration overrides the old after a cutoff

Use a date-based condition so that orders before the cutoff use the old configuration, and orders on or after the cutoff use the new one. This model gives a clean, time-based transition with no mixing of logic.

## When to Use Code for an Orchestration Change

You can handle most orchestration plan changes using a configuration—modifying scenarios, step definitions, conditions, and step dependencies—rather than custom code. Configuration changes are safer to deploy across a phased rollout because you can control them with conditions and run them in parallel with existing logic. Use custom code, such as Apex or Flow, only when the change requires logic that conditions can't express.

 
| Task | How to Use Code |
| --- | --- |
| Transform data | Use code to reshape, map, or enrich payload data that a step passes to a downstream system. |
| Calculate a business value | Use code for calculations that go beyond a condition's comparison of field values, such as pricing or eligibility logic. |
| Call an integration endpoint | Use code to connect a step to an external fulfillment system through a callout. |
| Enforce an API contract | Use code when a step must produce or consume a specific request or response contract that a downstream system requires. |

Modifying underlying logic, such as Apex or Flow, while keeping the same step definition is safe only if the input and output contract stays identical. Any change to parameters or required payload properties can cause a running step to fail.

## Impact of Entity-Level Changes by Order State

The patterns and coexistence models above work by editing one or more of four entities—fulfillment scenarios, step definitions, conditions, and step dependencies. This table lists the full effect of each entity-level change on new, running, and supplemental orders, so you can check the outcome for the specific change you're making.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Impact of Orchestration Configuration Changes by Order State">
        <caption>Impact of Orchestration Configuration Changes by Order State</caption>
        <colgroup>
          <col style="width:16%">
          <col style="width:24.000000000000004%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d145115e343">Entity</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d145115e346">Type of Change</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d145115e349">New Orders</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d145115e352">Running Orders</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d145115e355">Supplemental Orders</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d145115e343 ">Fulfillment scenario</td>

            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Add a new record</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">Applies to the new order.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">New step groups with steps are added to a plan if the scenario qualifies for a
              supplemental order.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Delete a record</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">The linked step group isn't considered in the plan. Steps that belong to that
              step group aren't created.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">Steps that were created because this scenario existed are canceled or
              discarded, depending on the execution state of the step.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Change product or step group in an existing record</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">The new configuration applies to the new order. New conditions, if any, are
              evaluated, and the steps are created.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">Steps that were created under the old configuration are canceled or discarded,
              depending on the execution state of the step, and new step groups with steps are
              added to the plan if the new configuration qualifies for the supplemental
              order.</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d145115e343 ">Condition on fulfillment scenario</td>

            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Add a new condition</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">The new condition is evaluated, and if it qualifies, the steps are
              created.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">If the scenario stops qualifying because of the condition, the steps are
              canceled or discarded, depending on the execution state of the step.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Delete a condition</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">Step definitions that are part of the step group are used to create new
              steps.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">The scenario can start qualifying. If it does, the steps are added during the
              supplemental order's plan reconciliation process.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Change criteria of an existing condition</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">The new criteria are evaluated. Based on the outcome, steps are either created
              or ignored.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">If the scenario starts qualifying under the new criteria, the steps are added
              during the supplemental order's plan reconciliation process. If it stops qualifying,
              the steps are canceled or discarded, depending on the execution state of the
              step.</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d145115e343 ">Fulfillment step definition</td>

            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Add a new record</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">Steps are created for the new step definition.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">Steps are created for the new step definition.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Delete a record</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">Not allowed to delete if incomplete steps refer to it.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">Not allowed to delete if incomplete steps refer to it.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">Not allowed to delete if incomplete steps refer to it. If the step is
              completed, compensations are inserted into the plan.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Add a new step</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">If the scenario qualifies, the step is added to the plan.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">If the scenario continues to qualify, the step is added during the supplemental
              plan reconciliation process.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Delete a step</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">The deleted step definition is ignored. If any plan has an incomplete step
              based on the given step definition, the step definition can't be deleted.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">Not allowed to delete if incomplete steps refer to it.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">The step is canceled or discarded, depending on the state of execution. If any
              plan has an incomplete step based on the given step definition, the step definition
              can't be deleted.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Change step type</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">The step is created with the new step type.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">Ignored during plan reconciliation.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Change step scope</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">Steps are created in the new scope.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">The supplemental order is rejected.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Change point of no return (PONR)</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">Steps are created with the new PONR value.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">Ignored during plan reconciliation.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Change amend or cancel step group</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">Steps are created with reference to the amend and cancel groups.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">Ignored during plan reconciliation.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Change Apex, Flow, integration definitions, or assignment rules</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">Steps are created with reference to the new Apex or Flow. The latest active
              version of the flow is used.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">Currently executing steps run the old version if execution started before the
              Apex or Flow was changed. If the step runs after the change, the new version runs.
              If the contract—input, output, or pre- and post-conditions—changes for the new
              implementation, the step can fail.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">Depends on whether the step's contract—input, output, or implemented
              functionality—changes. If it does and the step runs, the step can fail. If you
              change the Apex class or flow in the definition but leave the old Apex class or flow
              as-is, the steps can run without issues, depending on other changes in dependent
              classes, configurations, and subflows.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Add a new condition</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">The new condition is referenced from the fulfillment step record that's
              created.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">Conditions added to the definition after the step is created are
              ignored.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Delete a condition</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">The fulfillment step record is created without a reference to the
              condition.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">Conditions (execute or resume on ruleset lookup values) that are deleted from
              the definition are also removed from running steps.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">Conditions deleted from the definition after the step is created are ignored,
              and the old condition is evaluated.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Change criteria of an existing condition</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">The fulfillment step record references the ruleset.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">The fulfillment step record references the ruleset. A change in the condition
              affects execution by skipping or running the step.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">The fulfillment step stores only the reference to the ruleset. If the criteria
              change, the new criteria are evaluated during orchestration execution.</td>

          </tr>
          <tr class="">
            <td data-label="Entity" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d145115e343 ">Step dependency definition</td>

            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Add a new dependency between existing steps</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">Applies to the new order.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">The new dependency record is added during plan reconciliation. This dependency
              record might or might not affect the actual orchestration execution.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Add a dependency between an existing step and a newly added step</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">Applies to the new order.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">The new dependency record is added during plan reconciliation.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Add a dependency between a newly added step and an existing step</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">Applies to the new order.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">The new dependency record is added during plan reconciliation. This dependency
              record might or might not affect the actual orchestration execution.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Add a dependency between two newly added steps</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">Steps are created with fulfillment step dependency records between them, as
              long as the steps are in the right scope.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">The new dependency record is added during plan reconciliation.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Delete a dependency</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">Steps are created without any fulfillment step dependency record between
              them.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">A dependency record, once created, isn't deleted.</td>

          </tr>
          <tr class="">
            <td data-label="Type of Change" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e346 ">Change dependency scope</td>

            <td data-label="New Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e349 ">Applies to the new order.</td>

            <td data-label="Running Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e352 ">No impact.</td>

            <td data-label="Supplemental Orders" class="slds-cell-wrap" style="vertical-align:top;" headers="d145115e355 ">No impact.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Design Your Order Orchestration](https://help.salesforce.com/s/articleView?id=ind.dro_design_time_orchestration.htm&release=264.0.0&type=5 "Build strategic, efficient, and adaptable order orchestration in Dynamic Revenue Orchestrator (DRO). Create order fulfillment steps, fulfillment step groups, dependencies, and rules for how DRO fulfills orders. Fulfillment steps can be automated, manual, or dependent on other steps.")