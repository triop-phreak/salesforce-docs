---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d205dafb118f8e3f2a69bf90b8546ba170b201f84f0b3b11d907f481d1fe5b7
title: Shift Scheduling Considerations and Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_shift_sched_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_shift_sched_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 700963094fc734d50e0cf4ed18b9a5d8cb72740a4837e8fd0c77bf33da11b246
description: Review considerations and limits for the shift scheduling tools.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Shift Scheduling Considerations and Limits

Review considerations and limits for the shift scheduling tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">View supported editions</a>.</td></tr></tbody></table>

Shift scheduling tools are available with a Shift Scheduling or Workforce Engagement license. Depending on which license you have, keep these considerations and differences in mind.

- For Shift Scheduling, assign the Shift Scheduling Planner and Shift Scheduling Agent permission set licenses.
- For Workforce Management, assign the Workforce Engagement Analyst, Workforce Engagement Planner, and Workforce Engagement Agent permission set licenses.
- To map job profiles to Omni-Channel queues, Workforce Management planners use the Workforce Management Configuration app in Setup.
- The Match Queue scheduling rule is available only in Workforce Management with an Omni-Channel queue-based routing workflow. In Workforce Management, you can create a capacity plan based on historical workloads. You can then use shift templates and create shifts in bulk from a capacity plan.
- A planner can define shift segment types in Shift Scheduling and Workforce Management. In Shift Scheduling, the adherence threshold and background color fields don't apply.

How support reps view shift assignments and shift segments depends on whether you're using Shift Scheduling or Workforce Management.

- In Shift Scheduling, a support rep sees assigned shifts when they open the Shifts related list on their Service Resource record. Support reps can view shift segments in a related list on the shift. Access requires the Shift Scheduling Agent permission set.
- In Workforce Management, support reps can view shifts with defined shift segments in Home. Only published shifts are visible. Admins must set up Home and assign support reps to the Workforce Engagement Agent permission set. In Workforce Management, shift segments also pair with Intraday Management to monitor under- or overstaffing, make real-time adherence updates, and send email notifications to support reps when their schedule changes.
- To update shift segments, planners can open a Shift record and modify segments. To update shift segments in Workforce Management, they can also use the Intraday Management dashboard.

## General Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38427e102">Limit</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38427e105">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e102 ">Maximum number of service resources per user</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e105 ">1 per service resource type</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e102 ">Maximum number of service resource preferences</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e105 ">1 per service resource</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e102 ">
              <p>Maximum number of records for these objects:</p>
              <p style="margin-bottom:0;">Shifts, shift templates, shift scheduling operations, service resources, service territories, job profiles, operating hours, resource absences, or scheduling constraints</p>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e105 ">Platform behavior; 2000 records can be viewed without searching</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e102 ">Maximum number of time slots or service territory members</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e105 ">Platform behavior</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e102 ">Maximum number of service resources per service territory</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e105 ">Up to 2000 service resources per service territory</td>

          </tr>
        </tbody>
      </table>

## Scheduling Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38427e180">Limit</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38427e183">Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e180 ">Maximum number of shift segment types</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e183 ">200 records</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e180 ">Maximum number of shift segments</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e183 ">10 shift segment types per shift</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e180 ">Maximum number of shifts loaded per service resource group</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e183 ">Will load up to 2000 shifts per 25 service resources within a group</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e180 ">Maximum number of shifts loaded per job profile group</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e183 ">Will load up to 2000 shifts per 25 job profiles within a group</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e180 ">Maximum number of shifts that can be batch assigned (using Assign)</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e183 ">200 shifts at once</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e180 ">Maximum number of shifts on which Mass Shift Update can assign and update status</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e183 ">The number of shifts within a 90-day timespan. We recommend that you select less than 50,000 shifts. It can take a few hours to assign and update the status on 50,000 shifts.</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e180 ">Maximum number of scheduling rules</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e183 ">50</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e180 ">Maximum number of scheduling constraints</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e183 ">50</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e180 ">
              <p>Maximum number of records per page in these Shift Manager views</p>
              <p>View Shifts</p>
              <p>View Service Territories</p>
              <p>View Job Profiles</p>
              <p style="margin-bottom:0;">View Operating Hours</p>
            </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e183 ">Up to 2000 records per page</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e180 ">Maximum number of Resource Absence records per page in the Shift Manager</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e183 ">Up to 300 records per page</td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e180 ">Maximum historical data in adherence metrics (Workforce Management only)</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d38427e183 ">Up to the past 365 days</td>

          </tr>
        </tbody>
      </table>