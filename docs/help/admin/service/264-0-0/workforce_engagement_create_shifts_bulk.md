---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfb052ddfd26d7d120fdfe7dd87c12119ec29f934aabc7c6d411e34ba9e2668a
title: Create Shifts from a Capacity Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_create_shifts_bulk.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_shifts_bulk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 520c60cc42234a02612fdeeb18d1572d52ed17804c5bd1ab75091448eb219e48
description: Use a capacity plan to create the shifts your contact center needs to meet its staffing requirements. The capacity plan defines the coverage you need. When you create shifts from a capacity plan, the process accounts for existing shifts and uses your shift templates to create only the additional shifts needed.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create Shifts from a Capacity Plan

Use a capacity plan to create the shifts your contact center needs to meet its staffing requirements. The capacity plan defines the coverage you need. When you create shifts from a capacity plan, the process accounts for existing shifts and uses your shift templates to create only the additional shifts needed.

### Required Editions

You can also choose to automatically assign service resources to the new shifts and create shift segments for activities such as work and breaks. After the process runs, review the generated shifts, assignments, and shift segments in Schedule Manager.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">View supported editions</a>.</td></tr></tbody></table>

**User Permissions Needed**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To create shifts from a capacity plan:</td><td class="slds-cell-wrap" style="vertical-align:top;">Shift Scheduling Planner OR Workforce Engagement Planner</td></tr></tbody></table>

## Before You Begin

Before you create shifts from a capacity plan, make sure that you've completed the setup in this table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114200e95">Setup Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114200e98">Documentation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setup Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d114200e95 ">A capacity plan that covers up to 12 weeks</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114200e98 ">Create a Capacity Plan</td>

          </tr>
          <tr class="">
            <td data-label="Setup Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d114200e95 ">A service territory with operating hours, and service resources assigned to
              it</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114200e98 ">
              <ul>
                <li>Create Operating Hours with Time Slots</li>

                <li>Create a Service Territory and Add Members</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setup Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d114200e95 ">Job profiles for the service resources</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114200e98 ">
              <ul>
                <li>Create a Job Profile</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setup Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d114200e95 ">At least one shift template, mapped to job profiles</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114200e98 ">
              <ul>
                <li>Create Shift Templates</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setup Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d114200e95 ">If you use <strong>Auto-create child activities</strong>: segment types and, optionally,
              break rules</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114200e98 ">
              <ul>
                <li>Preparing to Use Shift Segments</li>

                <li>Create a Shift Segment Type</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setup Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d114200e95 ">If you use <strong>Auto-assign shifts to resources</strong>: skills, scheduling
              constraints, and scheduling rules (including Match Territory)</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114200e98 ">
              <ul>
                <li>Create and Assign Skills</li>

                <li>Create a Scheduling Constraint</li>

                <li>Create a Scheduling Rule</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setup Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d114200e95 ">If you use <strong>Auto-assign shifts to resources</strong>: fatigue-aware rules
              (optional)</td>

            <td data-label="Documentation" class="slds-cell-wrap" style="vertical-align:top;" headers="d114200e98 ">Fatigue-Aware Rules </td>

          </tr>
        </tbody>
      </table>

## How Shifts and Segments Are Created

When you create shifts from a capacity plan, the process creates only the additional shifts needed to meet the plan's requirements. It subtracts existing shifts for the same service territory, job profile, and date range from the total number of shifts required. For example, if the plan requires 30 shifts and 8 existing shifts count toward that coverage, the process creates 22 shifts. If you run shift creation again and all 30 shifts still count toward the required coverage, no additional shifts are created.

Each shift template is mapped to a job profile. The template determines the start time and duration of the shifts created for that profile.

The service territory's time slots and operating hours determine when shifts can be scheduled:

- If the service territory has time slots, shifts fall within those time slots.
- If the service territory has operating hours but no time slots, any shift template that matches the service resource's skills is valid.

If you select **Auto-create child activities**, the process divides each new shift into segments. A segment is a block of time in a shift with a type, such as work or break. Break rules define a time window rather than an exact break time. The process schedules a break within that window, so service resources can take breaks at slightly different times while maintaining service levels. Breaks are never scheduled outside the shift. If no break rule is active, shifts contain only work segments.

Shifts are planned in 15-minute units. Adjacent segments of the same type for the same service resource are then merged into blocks of up to 60 minutes. An intervening segment of a different type prevents the merge.

## How Shifts Are Assigned

If you select **Auto-assign shifts to resources**, the process assigns a service resource to each shift it creates. A service resource is assigned only to shifts with templates that match the resource's skills.

Your scheduling rules determine which service resources are eligible for each shift:

- **Minimum rest between shifts:** Requires a minimum gap between the end of one shift and the start of the next.
- **Minimum consecutive weekly rest:** Requires one uninterrupted rest period within each rolling window of days.
- **Maximum contracted work**: Keeps scheduled hours within the limit for the specified period.
- **Multi-breaks**: Places one or more breaks in each shift when a break rule is active.

These rules take existing shifts into account when creating new shifts. Existing shifts are locked, and their breaks aren't moved.

If there aren't enough eligible service resources, the process creates unassigned shifts.

## Limits and Considerations

These limits and considerations apply when you create shifts from a capacity plan:

- Each shift template must last at least 1 hour. It must also start and end on a quarter hour, such as 10:00, 10:15, 10:30, or 10:45.
- Shift templates must start and end on the same day in the service territory's time zone. Automated Scheduling skips templates that cross midnight.
- Shifts are created only for work that falls within the operating hours of the capacity plan's primary service territory.
- Existing shifts count toward the required coverage. If you run shift creation again for the same plan and dates, existing shifts are updated. A wider date range adds shifts only for the new days. A narrower range deletes nothing.
- Shift creation runs in the background and can take up to 2 hours, depending on the size of the capacity plan. To check the status and see when the run finishes, open the Shift Scheduling Operations record. If the process is still In Progress after 2 hours, its status changes to Failed.
- Errors and warnings from a run aren't currently visible to users.
- If your org has triggers or automations on shifts or shift activities, make sure that they don't change records in ways that conflict with the scheduling results. If they do, deactivate them before you create shifts.
- Absences, including approved absences, aren't considered when shifts are created. If you select **Auto-assign shifts to resources**, a service resource can be assigned to a shift during an approved absence. Review the assignments against approved absences before you publish the shifts.

## Create Shifts from a Capacity Plan

1. In the Service Console, open the **Schedule Manager** tab.
2. From the dropdown menu next to New from Template, select **Create Shifts from Capacity Plan**.
3. Select the capacity plan, and then optionally select a scheduling policy.
4. Enter a start date and an end date within the plan's date range. To create shifts for only part of the plan, use a shorter range.
5. To also assign service resources or add activities, select one or both options:
    - **Auto-assign shifts to resources**: Assigns a service resource to each shift and sets the shift status to Published. If you clear this option, the shifts are unassigned and have the Tentative status.
    - **Auto-create child activities**: Adds segments, such as work and breaks, to the shifts.
6. Click **Create Shifts**. The process runs in the background.
7. Track the process in the Shift Scheduling Operations record. The record shows the status of the process and the number of shifts processed.
8. When Process Status shows Completed, review the new shifts in the Schedule Manager tab.
9. If you selected **Auto-create child activities**, in the **Schedule Manager** tab, select **1 Day** from the view dropdown and turn on **Show Activities** to see the activities in each shift.

![Example: Staff a Retailer's Post-Holiday Returns Queue](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_example.png)

Example: Staff a Retailer's Post-Holiday Returns Queue

An online retailer expects an increase in calls and chats about returns and exchanges during the first week after the holidays. To prepare, Maya, the workforce planner, creates a capacity plan for the East Contact Center service territory and the Returns Support job profile. The plan requires 30 shifts, and 8 manually created shifts already count toward that coverage.

Maya has two shift templates mapped to the Returns Support job profile:

- An opening shift from 8:00 AM to 4:00 PM
- A shift from 10:00 AM to 6:00 PM to cover the afternoon peak

She also sets up a break rule that schedules a 30-minute break between 11:30 AM and 1:30 PM, and a minimum rest rule of 15 hours between shifts. The service resources are members of the East Contact Center service territory.

In Schedule Manager, Maya clicks **Create Shifts from Capacity Plan** and selects the returns capacity plan and the dates for the first week after the holidays. She then selects **Auto-assign shifts to resources** and **Auto-create child activities**.

When the process finishes, Maya reviews the results in the **1 Day** view with **Show Activities** turned on:

- **Shifts:** The process created 22 new shifts, which brings the total to the 30 the plan requires.
- **Activities:** Two service resources on the 8:00 AM to 4:00 PM shift have breaks at different times. One breaks at 12:00 PM and the other at 12:30 PM. Both breaks fall inside the break window, so the queue stays covered.
- **Assignments:** A service resource who works the 10:00 AM to 6:00 PM shift on Monday isn't assigned the 8:00 AM shift on Tuesday. That would leave only 14 hours of rest. Instead, the resource gets another shift that respects the 15-hour rule.
- **Unassigned shifts:** Two of the 22 shifts have no service resource, because no eligible resources were left. These shifts appear in Unassigned Shifts with the Tentative status.

Before publishing, Maya checks the assignments against approved absences and assigns resources to the two open shifts.