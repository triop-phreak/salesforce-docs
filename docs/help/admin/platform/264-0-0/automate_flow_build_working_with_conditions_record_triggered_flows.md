---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 796d9fbb7a81a5c8f497f0df4d78e69a5f49696ffcef4d4b0af6ae4a6c0f3ecd
title: How Entry Conditions Work in Record-Triggered Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_working_with_conditions_record_triggered_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_working_with_conditions_record_triggered_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 336c815e584b77f307950e9f15c195c2922d0c1df4ae9a8e31c5792919c9bbb6
description: Entry conditions control when record-triggered flows run. Use AND, OR, custom logic, or formula-based conditions in the Start element to run your flow only when the relevant records change.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# How Entry Conditions Work in Record-Triggered Flows

Entry conditions control when record-triggered flows run. Use AND, OR, custom logic, or formula-based conditions in the Start element to run your flow only when the relevant records change.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## How Entry Conditions Work and Why They Matter

The Start element is central to every record-triggered flow. First select the object of the triggering record and then choose whether the flow triggers on record creation, update, or deletion.

Next, set up the entry conditions. Entry conditions limit when your flow runs. Without conditions, a flow runs on every record change, which can exceed governor limits or cause unintended automation. With conditions, the flow runs only when the record meets your criteria, which improves performance and keeps automation focused on the right records.

In the Set Entry Conditions section of the Start element, select how to evaluate the conditions: all conditions met (AND), any condition met (OR), custom logic is met, or a formula that evaluates to true. Review each option to understand its behavior.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note If you delete a custom field that’s referenced in a flow's entry criteria, formulas, or other flow elements, the flow fails at runtime with **UNKNOWN\_EXCEPTION: An unexpected error occurred**. Salesforce prevents deleting custom fields that active or inactive flow versions reference, through dependency checking. Before deleting a custom field, check all flow versions and remove references from entry criteria, formulas, assignments, and other flow elements.

## All Conditions Are Met (AND)

To run the flow when all conditions are true, use the All Conditions Are Met (AND) option. In the Set Entry Conditions section in the Start element, for Condition Requirements, select **All Conditions Are Met (AND)**.

The flow runs only when a record transitions from failing at least one condition to meeting all of them. If a record already meets all conditions before and after an update, the flow doesn't run. Salesforce schedules any [scheduled paths](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_scheduled_path.htm&release=264.0.0&type=5 "Use scheduled paths in record-triggered flows to run some elements on a different path at a scheduled time. You can base the scheduled time on the record-triggering event or on a date or date/time field in the record.") only when the previous record state didn't meet the requirements but the updated record does.

For example, a record-triggered flow runs when a user creates an account or updates an account to meet these conditions: `Industry equals Agriculture` AND `Billing State equals CA`.

For new records, Salesforce treats the before state as not meeting any conditions, so a new record that meets all conditions always triggers the flow.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d336594e112">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d336594e115">Result</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e112 ">
              <p>A new account where:</p>
              <ul>
                <li>Industry = Agriculture</li>

                <li>Billing State = CA</li>

              </ul>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e115 ">The flow triggers because the record meets both conditions. Salesforce
              schedules any scheduled paths.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e112 ">
              <p>A new account where:</p>
              <ul>
                <li>Industry = Finance</li>

                <li>Billing State = CA</li>

              </ul>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e115 ">The flow doesn't trigger. The record meets only one condition. Salesforce
              doesn't schedule any scheduled paths.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e112 ">
              <p>An existing account where: </p>
              <ul>
                <li>Industry = Agriculture</li>

                <li>Billing State = CA</li>

                <li>Status = Negotiating</li>

              </ul>
              <p>Updates to: </p>
              <ul>
                <li>Industry = Agriculture</li>

                <li>Billing State = CA</li>

                <li>Status = Quote Sent</li>

              </ul>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e115 ">The flow doesn't trigger. The record met the conditions before the user updated
              the record, and the record still meets the conditions. Salesforce doesn't schedule
              any new scheduled paths, but already-scheduled paths stay scheduled.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e112 ">
              <p>An existing account where:</p>
              <ul>
                <li>Industry = Finance</li>

                <li>Billing State = CA</li>

              </ul>
              <p style="margin-bottom:0;">Updates to Industry = Agriculture</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e115 ">The flow triggers. The record didn't meet the conditions before the update, but
              now meets the conditions. Salesforce schedules and scheduled paths.</td>

          </tr>
        </tbody>
      </table>

## Any Condition Is Met (OR)

To run the flow when a record meets one or more conditions, use the Any Condition Is Met (OR) option. In the Set Entry Conditions section in the Start element, for Condition Requirements, select **Any Condition Is Met (OR)**.

This option triggers the flow only when an update causes a record to transition from meeting none of the conditions to meeting at least one. If a record met at least one condition before the update, the flow doesn't run, even if the record meets more conditions later. Scheduled paths follow the same rule: they're scheduled only when the update triggers this transition. If an update causes the record to stop meeting any conditions, Salesforce cancels any already-scheduled paths.

For example, a record-triggered flow runs when a user creates or updates an account record and it meets at least one of these conditions: `Industry equals Agriculture` OR `Billing State equals CA`.

For new records, Salesforce treats the before state as not meeting any conditions, so a new record that meets at least one condition always triggers the flow.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d336594e251">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d336594e254">Result</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e251 ">
              <p>A new account where:</p>
              <ul>
                <li>Industry = Finance</li>

                <li>Billing State = CA</li>

              </ul>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e254 ">The flow triggers because one condition is met. Salesforce schedules any
              scheduled paths.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e251 ">
              <p>An existing account where:</p>
              <ul>
                <li>Industry = Agriculture</li>

                <li>Billing State = NJ</li>

              </ul>
              <p style="margin-bottom:0;">Updates to Billing State = CA</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e254 ">The flow doesn't trigger. The record met at least one condition before the user
              updated the record. Salesforce doesn't schedule any scheduled paths, but
              already-scheduled paths stay scheduled.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e251 ">
              <p>An existing account where:</p>
              <ul>
                <li>Industry = Finance</li>

                <li>Billing State = NJ</li>

              </ul>
              <p style="margin-bottom:0;">Updates to Industry = Agriculture</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e254 ">The flow triggers. The record didn't meet any conditions before, but at least
              one is met after the record update. Salesforce schedules any scheduled
              paths.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e251 ">
              <p>An existing account where:</p>
              <ul>
                <li>Industry = Finance</li>

                <li>Billing State = CA</li>

              </ul>
              <p style="margin-bottom:0;">Updates to Billing State = NJ</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e254 ">The flow doesn't trigger. After the update, the record meets none of the
              conditions, so Salesforce cancels any scheduled paths. </td>

          </tr>
        </tbody>
      </table>

## Custom Condition Logic Is Met

When you want to combine conditions in a specific way that isn’t simply all (AND) or any (OR), use custom condition logic. In the Set Entry Conditions section in the Start element, for Condition Requirements, select **Custom Condition Logic Is Met**. Then, in **Condition Logic**, enter an expression that references your conditions by number, such as 1 AND (2 OR 3).

The flow runs only when the custom logic expression evaluates to true for the triggering record. As with AND and OR, the flow runs only when a user creates or updates a record that makes the custom logic expression evaluate to true. Scheduled paths follow the same behavior as other condition types.

For example, a record-triggered flow runs when a user creates or updates an opportunity record that meets this condition logic 1 AND (2 OR 3).

- Condition 1: Stage | Equals | Proposal
- Condition 2: Amount | Is Changed | True
- Condition 3: Close Date | Is Changed | True

The flow runs only when an opportunity is in the Proposal stage and the user updates either the Amount field or the Close Date field.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d336594e382">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d336594e385">Result</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e382 ">
              <p>New opportunity created with:</p>
              <ul>
                <li>Stage = Proposal</li>

                <li>Amount = 5000</li>

                <li>Close Date = next month</li>

              </ul>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e385 ">The flow triggers because the record meets the custom logic. Salesforce
              schedules any scheduled paths.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e382 ">
              <p>Existing opportunity with:</p>
              <ul>
                <li>Stage = Proposal </li>

                <li>Amount = 5000</li>

                <li>Close Date = next month</li>

              </ul>
              <p style="margin-bottom:0;">Updates to Amount = 10000.</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e385 ">The flow triggers. The record meets condition logic 1 AND (2 OR 3): Stage is
              Proposal and Amount Is Changed is true. Salesforce schedules any scheduled
              paths.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e382 ">
              <p>Existing opportunity with:</p>
              <ul>
                <li>Stage = Proposal </li>

                <li>Amount = 5000</li>

                <li>Close Date = next month</li>

              </ul>
              <p style="margin-bottom:0;">Updates to Close Date = three months from now.</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e385 ">The flow triggers. The record meets condition logic 1 AND (2 OR 3): Stage is
              Proposal and Close Date Is Changed is true. Salesforce schedules any scheduled
              paths.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e382 ">
              <p>Existing opportunity with:</p>
              <ul>
                <li>Stage = New </li>

                <li>Amount = 5000</li>

                <li>Close Date = next month</li>

              </ul>
              <p>Updates to:</p>
              <ul>
                <li>Stage = Proposal</li>

                <li>Opportunity Source = Web</li>

              </ul>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e385 ">The flow doesn't trigger. The record meets condition 1, but doesn't meet
              condition 2 or 3 (Amount and Close Date weren't changed). Salesforce doesn't
              schedule any scheduled paths.</td>

          </tr>
        </tbody>
      </table>

## Considerations for Formula Evaluates to True

When your entry criteria are best expressed as a single formula, use Formula Evaluates to True. In the Set Entry Conditions section in the Start element, for Condition Requirements, select **Formula Evaluates to True**. Then enter a formula in the **Formula** field that returns `true` or `false`. The formula can reference fields on the triggering record and formula functions.

The flow runs only when the formula evaluates to `true` for the triggering record, even for new or updated records. Salesforce schedules or cancels scheduled paths using the same logic as other condition types.

For example, a record-triggered flow runs when this formula evaluates to true AND(Amount > 10000, TEXT(StageName) = "Proposal"). The flow runs only when the opportunity amount is greater than 10,000 and the stage is Proposal.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d336594e533">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d336594e536">Result</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e533 ">
              <p>New opportunity created with:</p>
              <ul>
                <li>Amount = 15000</li>

                <li>Stage = Proposal</li>

              </ul>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e536 ">The flow triggers. The formula evaluates to true. Salesforce schedules any
              scheduled paths.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e533 ">
              <p>Existing opportunity with:</p>
              <ul>
                <li>Amount = 5000 </li>

                <li>Stage = Proposal</li>

              </ul>
              <p style="margin-bottom:0;">Updates to Amount = 20000.</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e536 ">The flow triggers. The formula was false before and is true after the update.
              Salesforce schedules any scheduled paths.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e533 ">
              <p>Existing opportunity with:</p>
              <ul>
                <li>Amount = 15000 </li>

                <li>Stage = Proposal</li>

              </ul>
              <p style="margin-bottom:0;">Updates to Stage = Closed Won.</p>
            </td>

            <td data-label="Result" class="slds-cell-wrap" style="vertical-align:top;" headers="d336594e536 ">The flow doesn't trigger. The formula evaluates to false after the update.
              Salesforce cancels any scheduled paths.</td>

          </tr>
        </tbody>
      </table>

Some standard fields on the Event and Task objects aren't available in the formula when you set Condition Requirements to **Formula Evaluates to True**. You can still select these fields as conditions with the other options. If you reference one of these fields in the formula, Check Syntax returns an error that the field doesn't exist, and you can't activate the flow. These fields aren't available in the formula.

- Event: `EndDate`, `EndDateTime`, `IsReminderSet`, `ReminderDateTime`, `StartDateTime`
- Task: `IsHighPriority`, `IsReminderSet`, `ReminderDateTime`

To use one of these fields in your entry conditions, select a different option for Condition Requirements. For example, select **All Conditions Are Met (AND)**, and add the field as a condition.

## When to Run the Flow for Updated Records

If your flow runs on record creation and update, or on update only, and you’re setting conditions, consider how often you want the flow to trigger on update. This setting appears only after you specify entry conditions.

In the Start element, under Set Entry Conditions, for **When to Run the Flow for Updated Records** select one of the following.

- **Every time a record is updated and meets the condition requirements** — the flow runs on every update to the record, as long as the record meets your entry conditions after the update, regardless of whether the record already met the conditions before the update. Use this option when you want the flow to run on any change to a record that currently meets your criteria.
- **Only when a record is updated to meet the condition requirements** — the flow runs only when a record transitions into meeting your entry conditions. If the record already met the conditions and still does after the update, the flow doesn’t run. Use this option to reduce unnecessary runs; it's also required when scheduling paths from the Start element.