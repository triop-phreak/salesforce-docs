---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f96eb87ea0cdd53e79dc6a7bd0923c2a1786526a7aa294163841554b22cff5ff
title: Scheduling Rule Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_scheduling_rule_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_scheduling_rule_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a498cc67adef4c54f0b39e79e57ba03533c955a426b346cc8575cc35f8a802a
description: Scheduling rules help match service resources to shifts. When the scheduling logic looks for service resources to assign to shifts, it checks your rules.
products:
  - Field Service
release: "264"
---
# Scheduling Rule Types

Scheduling rules help match service resources to shifts. When the scheduling logic looks for service resources to assign to shifts, it checks your rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69715e72">Scheduling Rule Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69715e75">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scheduling Rule Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e72 ">Availability</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e75 ">
              <p>Checks if the service resource is available to be assigned to a
                shift. The Availability rule checks for the following conditions:</p>
              <ul>
                <li>The shift doesn’t overlap with an existing shift.</li>
                <li>No resource absence is scheduled.</li>
                <li>The operating hours on the primary territory align with the
                  shift duration.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scheduling Rule Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e72 ">Limit Non-Standard Shifts</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e75 ">Checks if the service resource has reached the monthly limit for
              non-standard shifts. Specify the limit in a scheduling constraint on
              each service resource or service territory.</td>

          </tr>
          <tr class="">
            <td data-label="Scheduling Rule Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e72 ">Match Skills</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e75 ">Checks if the service resource has the appropriate skills to be
              assigned to the shift. Skill levels aren’t considered. </td>

          </tr>
          <tr class="">
            <td data-label="Scheduling Rule Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e72 ">Match Queues</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e75 ">Checks if the service resource is a member of the appropriate
              queue to be assigned to the shift.</td>

          </tr>
          <tr class="">
            <td data-label="Scheduling Rule Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e72 ">Match Territory</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e75 ">Required: Checks if the service resource belongs to the shift’s
              territory.</td>

          </tr>
          <tr class="">
            <td data-label="Scheduling Rule Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e72 ">Work Limit</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d69715e75 ">Checks if the service resource can handle the work unit maximum.
              You decide if the work unit max is measured in hours or shifts;
              choose a specific scheduling constraint to define the type of work
              required; and decide if the max is per day, week, or month. You can
              create custom scheduling constraints.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Create a Scheduling Objective for Shifts](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_objectives.htm&release=264.0.0&type=5 "Planners and administrators can optimize the shift scheduling process by adding Scheduling Objectives, which apply various business goals to the scheduling process.")
- [Create a Scheduling Rule for Shifts](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_rules_create.htm&release=264.0.0&type=5 "Create rules that define which shifts are to be assigned to which service resources. You can use the default rules, or create your own scheduling rules.")
- [Add Shift Scheduling Constraints](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_constraint_create.htm&release=264.0.0&type=5 "Scheduling constraints are records that are defined on the service resource or service territory. They set  the limit for how many shifts, in units or hours, can be assigned to a resource over a given time period (for example a day, week, or month). To match service resources to shifts, the work limit-type scheduling rule looks first for a constraint on the service resource. If no constraint is found, the rule looks for a scheduling constraint on the service territory.")