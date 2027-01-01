---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ac384f52292ca0a98d5730abdfa4ad21efdab53ecfcf98f73b7e0262d041217
title: Default Scheduling Policies in Workforce Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_policies_manage_default.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_policies_manage_default.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba47c860c62b3996067aa2ce9b9eefc240bcfc49f4a7800503796fafacd6ed05
description: Workforce Scheduling includes scheduling policies available by default that cover common scenarios. For field only scheduling, this includes reducing cost by minimizing travel and overtime, scheduling appointments as soon as possible, scheduling to preferred resources, and balancing scheduling so that results are sufficient across all competing preferences. For on-site only scheduling, this includes workload balancing. If you have both field and on-site scheduling enabled, all these default policies are available.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Default Scheduling Policies in Workforce Scheduling

Workforce Scheduling includes scheduling policies available by default that cover common scenarios. For field only scheduling, this includes reducing cost by minimizing travel and overtime, scheduling appointments as soon as possible, scheduling to preferred resources, and balancing scheduling so that results are sufficient across all competing preferences. For on-site only scheduling, this includes workload balancing. If you have both field and on-site scheduling enabled, all these default policies are available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

For field scheduling, and when both field and on-site scheduling are enabled, the Cost Optimized scheduling policy is the org’s system default policy in Setup. This default is applicable also if there’s no explicit default policy selection.

You weight each objective in the policy. Weights are relative — they tell the scheduling engine how much each objective matters compared to the others in the same policy. Higher weight means the engine prioritizes that objective more when grading candidate schedules. You assign weights proportionally: if minimizing travel matters twice as much as scheduling as soon as possible, give it roughly twice the weight.

## Cost Optimized Scheduling Policy

Prioritizes cost reduction by minimizing travel and overtime. This policy is best for organizations where cost control is the primary scheduling driver. This scheduling policy is available by default for field scheduling, and when both field and on-site scheduling is enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19830e81">Objective</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19830e84">Weight</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19830e87">Configuration</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e81 ">Minimize Travel</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e84 ">300</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e87 ">
              <p>Exclude Travel from Home Base: Off</p>
              <p style="margin-bottom:0;">Exclude Travel to Home Base: Off</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e81 ">Same Site</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e84 ">80</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e87 ">Exact Location: Off</td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e81 ">ASAP</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e84 ">100</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e87 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e81 ">Minimize Overtime</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e84 ">360</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e87 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e81 ">Preferred Resource</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e84 ">30</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e87 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Customer First Scheduling Policy

Schedules work as soon as possible to minimize customer wait times. The Customer First policy includes a single ASAP objective at the highest weight to maximize scheduling speed for all work equally. This scheduling policy is available by default for field scheduling, and when both field and on-site scheduling is enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19830e183">Objective</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19830e186">Weight</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19830e189">Configuration</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e183 ">Minimize Travel</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e186 ">300</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e189 ">
              <p>Exclude Travel from Home Base: Off</p>
              <p style="margin-bottom:0;">Exclude Travel to Home Base: Off</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e183 ">Same Site</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e186 ">80</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e189 ">Exact Location: Off</td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e183 ">ASAP</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e186 ">30,000</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e189 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e183 ">Minimize Overtime</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e186 ">360</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e189 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e183 ">Preferred Resource</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e186 ">30</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e189 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Resource Preference Scheduling Policy

Routes work to preferred resources with higher-priority, even if the travel time or wait time increases. This scheduling policy is available by default for field scheduling, and when both field and on-site scheduling is enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19830e286">Objective</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19830e289">Weight</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19830e292">Configuration</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e286 ">Minimize Travel</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e289 ">300</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e292 ">
              <p>Exclude Travel from Home Base: Off</p>
              <p style="margin-bottom:0;">Exclude Travel to Home Base: Off</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e286 ">Same Site</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e289 ">80</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e292 ">Exact Location: Off</td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e286 ">ASAP</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e289 ">100</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e292 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e286 ">Minimize Overtime</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e289 ">360</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e292 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e286 ">Preferred Resource</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e289 ">30</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e292 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e286 ">Resource Priority</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e289 ">3,000</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e292 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Balanced Scheduling Policy

Balances competing scheduling preference with reasonable trade-offs between speed, cost, and resource utilization. This policy is suitable for organizations that want fast scheduling without sacrificing all cost control. This scheduling policy is available by default for field scheduling, and when both field and on-site scheduling is enabled.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19830e400">Objective</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19830e403">Weight</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19830e406">Configuration</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e400 ">Minimize Travel</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e403 ">300</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e406 ">
              <p>Exclude Travel from Home Base: Off</p>
              <p style="margin-bottom:0;">Exclude Travel to Home Base: Off</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e400 ">Same Site</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e403 ">80</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e406 ">Exact Location: Off</td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e400 ">ASAP</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e403 ">9,000</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e406 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e400 ">Minimize Overtime</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e403 ">360</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e406 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Objective" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e400 ">Preferred Resource</td>

            <td data-label="Weight" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e403 ">30</td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d19830e406 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

## Workload Balancing (On-Site) Scheduling Policy

Distributes on-site appointments evenly across resources to balance workload and resource utilization. This policy is suitable for organizations that want on-site work distributed evenly across their resources. This scheduling policy is available by default for on-site scheduling, and when both field and on-site scheduling is enabled.

  
| Objective | Weight | Configuration |
| --- | --- | --- |
| Load Balancing | 1 |   |