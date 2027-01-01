---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f09fd43e6fac1be469d33a275fd29f25ee8ee730fd6a881ee1940fe9dd4ba3d
title: Milestone Recurrence Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/entitlements_milestone_sequential_recurrence.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.entitlements_milestone_sequential_recurrence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4db8c9fd8b896aabb9a0198fbd82a68b47f36389f1aadaa7ba0bf68fe5f4ccec
description: When you create a milestone, you must choose its recurrence type. Learn what each recurrence type means and when to use it.
products:
  - Service Cloud
release: "264"
---
# Milestone Recurrence Types

When you create a milestone, you must choose its recurrence type. Learn what each recurrence type means and when to use it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

There are three milestone recurrence types in Salesforce:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149234e65">Recurrence Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149234e68">What It Means</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149234e71">How the Start Date is Determined</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149234e74">Examples</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Recurrence Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d149234e65 "> No Recurrence</td>

          <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d149234e68 ">The milestone only occurs once on the support record*.</td>

          <td data-label="How the Start Date is Determined" class="slds-cell-wrap" style="vertical-align:top;" headers="d149234e71 ">The Start Date is the time when the milestone criteria are met on the
            record.</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d149234e74 ">
            <p>“First Response”</p>
            <p style="margin-bottom:0;">“Resolution Time”</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Recurrence Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d149234e65 ">Independent</td>

          <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d149234e68 ">
            <p>The milestone occurs whenever the milestone criteria match the record criteria.
            </p>
            <p style="margin-bottom:0;">Only one occurrence of an independently recurring milestone can be active at a
              time.</p>
          </td>

          <td data-label="How the Start Date is Determined" class="slds-cell-wrap" style="vertical-align:top;" headers="d149234e71 ">The Start Date is the time when the milestone criteria are met on the record,
            regardless of when the previous occurrence was completed.</td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d149234e74 ">“Response Time”</td>

        </tr>
        <tr class="">
          <td data-label="Recurrence Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d149234e65 ">Sequential</td>

          <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d149234e68 ">
            <p>The milestone occurs on repeat whenever the milestone criteria match the record
              criteria. </p>
            <p style="margin-bottom:0;">Only one occurrence of a sequentially recurring milestone can be active
              at a time.</p>
          </td>

          <td data-label="How the Start Date is Determined" class="slds-cell-wrap" style="vertical-align:top;" headers="d149234e71 ">
            <p>For the first occurrence, the Start Date is the time when the milestone criteria
              are met on the case.</p>
            <p>For future occurrences:</p>
            <ul>
              <li>The Start Date is the time when the milestone criteria are met on the record, as
                long as it’s later than the previous occurrence’s Target Date.</li>

              <li>If an occurrence is completed <em>before</em> its Target Date and the milestone
                criteria are met on the record again, the next occurrence starts at the previous
                occurrence’s Target Date.</li>

              <li>If an occurrence is completed <em>after</em> its Target Date, the next
                occurrence’s Start Date is the time when the milestone criteria are met on the
                record.</li>

            </ul>
          </td>

          <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d149234e74 ">“Customer Contact Made”</td>

        </tr>
      </tbody>
    </table>

\*In these definitions, a support record includes cases and work orders.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_example.png)

Example

No Recurrence Type

A milestone named “Resolution Time” is set up to ensure that cases are resolved within 4 hours. The milestone has one criterion: Case: Status EQUALS New,Working,Escalated.

Here’s how this milestone can be used:

1. At 10 a.m., a case is created whose Status is New, causing the milestone criteria to match the case criteria.
2. The “Resolution Time” milestone is automatically created with these settings:
    - Start Date = 10 a.m. (the current time)
    - Target Date = 2 p.m. (4 hours from the Start Date)
3. At 1 p.m., the support rep resolves the customer’s issue and closes the case, and the milestone is marked complete.

Independent

A milestone named “Engineer Solution Proposed” is set up to track case escalation to Engineering. When this milestone occurs, the support rep expects a proposed solution from Engineering within 4 hours. The milestone has one criterion: “Case: Status EQUALS Waiting on Engineer” (a custom status).

Here’s how this milestone can be used:

1. At 10 a.m., the support rep escalates a case to Engineering, causing the milestone criteria to match the case criteria.
2. An occurrence of the “Engineer Solution Proposed” milestone is automatically created with these settings:
    - Start Date = 10 a.m. (the current time)
    - Target Date = 2 p.m. (4 hours after the Start Date)
3. At 11 a.m., well before the Target Date, an engineer proposes a solution that’s sent to the customer. The milestone is marked complete manually or via a workflow.

If the proposed solution works, there may be no other occurrences of the “Engineer Solution Proposed” milestone on the case. However, if the solution doesn’t solve the customer’s issue, another occurrence would be created:

1. At 1 p.m., the support rep re-escalates the case to Engineering, causing the milestone criteria to match the case criteria.
2. A second occurrence of the “Engineer Solution Proposed” milestone is created with these settings:
    - Start Date = 1 p.m. (the current time)
    - Target Date = 5 p.m. (4 hours after the Start Date)

The case now has two “Engineer Solution Proposed” milestones:

- One completed milestone that started at 10 a.m.
- One incomplete milestone that started at 1 p.m. and has a Target Date of 5 p.m.

The milestone can recur as many times as necessary until the entitlement process is completed.

Sequential

A milestone named “Customer Contact Made” is set up to track daily contact with a customer as part of an SLA. When this milestone occurs, the support rep has 24 hours to communicate with the customer.

Here’s how this milestone can be used:

1. At 10 a.m. on Monday, a case is created whose entitlement process includes the “Customer Contact Made” milestone. The milestone has these settings:
    - Start Date = 10 a.m. Monday (the current time)
    - Target Date = 10 a.m. Tuesday (24 hours after the Start Date)
2. At 11 a.m. on Monday, the support rep communicates with the customer. This means that the milestone can be marked complete, and milestone’s second occurrence is created. However, because the previous occurrence’s Target Date is still in the future, the Start Date of the second occurrence is 10 a.m. Tuesday.

The case now has two “Customer Contact Made” milestones:

- One completed milestone that started at 10 a.m. Monday
- One incomplete milestone that is scheduled to start at 10 a.m. Tuesday with a Target Date of 10 a.m. Wednesday

If the support rep communicates with the customer multiple times on Monday, it doesn’t affect the Tuesday milestone.

#### See Also

- [Work with Entitlement Processes](https://help.salesforce.com/s/articleView?id=service.entitlements_process_overview.htm&release=264.0.0&type=5 "Entitlement processes help you provide a consistent level of support to your customers. Learn how entitlement processes work and how to update them.")
- [Add a Milestone to an Entitlement Process](https://help.salesforce.com/s/articleView?id=service.entitlements_milestone_adding_sla.htm&release=264.0.0&type=5 "Add milestones to entitlement processes to define required steps in your support process.")