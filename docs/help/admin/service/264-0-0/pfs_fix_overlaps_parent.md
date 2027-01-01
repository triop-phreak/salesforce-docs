---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cc460600abcd1cdfe4a3a558d0c38377dc91b1dd40d0f61d91b0c000a0e4e17
title: Manage Field Service Scheduling Overlaps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_fix_overlaps_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_fix_overlaps_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39c838c359741bbf381057837495a7b5d4b9483ad7f612461b811d6ca0105ffa
description: To fix scheduling overlaps in Field Service, where one appointment overlaps with another appointment or an absence, use any of several available methods.
products:
  - Field Service
release: "264"
---
# Manage Field Service Scheduling Overlaps

To fix scheduling overlaps in Field Service, where one appointment overlaps with another appointment or an absence, use any of several available methods.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69808e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e71 ">To fix overlaps from the Classic Dispatch Console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e71 ">Fix Overlaps</td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

## Fix Overlaps Features When Using Enhanced Scheduling and Optimization

If you’re using Enhanced Scheduling and Optimization, several fix overlaps features are available.

- [Fix Schedule Overlaps Flow (Beta)](https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_fix_schedule_overlaps_flow.htm&type=5&language=en_US): Using Salesforce Flow, you can initiate a Resource Schedule Optimization request when an overlap is detected, based on event-driven criteria.  The flow identifies and resolves overlaps that occur when a mobile worker finishes an appointment late on the day of service. If service appointments can't be scheduled due to a lack of availability, higher priority work and other objectives in the scheduling policy determine which service appointments to schedule and which to drop.
- [Resource Schedule Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_resource_optimization_user.htm&type=5&language=en_US): Dispatchers can use this feature to reschedule appointments that overlap with other appointments or absences, for one service resource’s schedule, on any given date. This feature can schedule additional relevant work and attempt to further optimize a resource’s schedule in addition to fixing overlaps. If service appointments can't be scheduled due to a lack of availability, higher priority work and other objectives in the scheduling policy determine which service appointments to schedule and which to drop.
- [In-Day Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_resource_optimization_user.htm&type=5&language=en_US) and [Global Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_set_up_jobs_enhanced.htm&type=5&language=en_US): When running global optimization or in-day optimization, overlaps are fixed regardless of the status of the Fix Overlaps setting in the scheduling policy. Optimization always attempts to fix overlaps unless service appointments are pinned. If service appointments can't be scheduled due to a lack of availability, higher priority work and other objectives in the scheduling policy determine which service appointments to schedule and which to drop.

## Fix Overlaps Features When Not Using Enhanced Scheduling and Optimization

If you’re not using Enhanced Scheduling and Optimization, several fix overlaps features are available.

- [Scheduling recipes](https://help.salesforce.com/s/articleView?id=service.pfs_create_scheduling_recipe.htm&type=5&language=en_US): This feature provides several configurable, event-driven automations to trigger a Resource Schedule Optimization request. For example, you can create a scheduling recipe that triggers a Resource Schedule Optimization request when an appointment ends late and causes an overlap with another appointment. If service appointments can't be scheduled due to a lack of availability, higher priority work and other objectives in the scheduling policy determine which service appointments to schedule and which to drop.
- [Fix overlaps in the Gantt](https://help.salesforce.com/s/articleView?id=service.pfs_fix_overlaps.htm&type=5&language=en_US): Dispatchers can use this feature to reschedule appointments that overlap with other appointments or absences, for one service resource’s schedule. Overlapping appointments are rescheduled according to your [configured settings](https://help.salesforce.com/s/articleView?id=service.pfs_customize_fix_overlaps.htm&type=5&language=en_US). For example, choose whether unscheduled appointments are rescheduled in order of priority or keep the original schedule’s order. If Field Service can’t find a valid schedule for an appointment, you can define whether to put the appointment in jeopardy, unschedule it, or reshuffle other assignments. This feature doesn’t schedule any additional work or optimize a resource’s schedule. Fixing overlaps in the Gantt isn’t available when scheduling recipes are used.
- [Fix Overlaps in scheduling policies](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling.htm&type=5&language=en_US): If you select **Fix Overlaps** in a scheduling policy, service appointment overlaps are addressed during in-day or global optimization. Scheduling policies reschedule and fix service appointment overlaps for all resources in the optimized territories. Service appointments that overlap with resource absences are ignored. If service appointments can't be scheduled due to a lack of availability, higher priority work and other objectives in the scheduling policy determine which service appointments to schedule and which to drop.
- [Resource Schedule Optimization](https://help.salesforce.com/s/articleView?id=service.pfs_resource_optimization_user.htm&type=5&language=en_US): Dispatchers can use this feature to reschedule appointments that overlap with other appointments or absences, for one service resource’s schedule, on any given day. This feature considers the service appointment’s priority value, and it can also schedule additional relevant work and attempt to further optimize a resource’s schedule in addition to fixing overlaps. If service appointments can't be scheduled due to a lack of availability, higher priority work and other objectives in the scheduling policy determine which service appointments to schedule and which to drop.

## Use Cases

Review which feature to use for each use case and whether the feature is available with Enhanced Scheduling and Optimization.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:16.666666666666664%">
            <col style="width:16.666666666666664%">
            <col style="width:16.666666666666664%">
            <col style="width:16.666666666666664%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69808e253">I WANT TO…</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69808e256">WHAT STEPS DO I TAKE?</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69808e259">AVAILABLE WHEN USING ENHANCED SCHEDULING AND OPTIMIZATION</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69808e262">AVAILABLE WHEN NOT USING ENHANCED SCHEDULING AND OPTIMIZATION</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d69808e265">PERSONA</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e253 ">Manually fix overlapping appointments directly from the Gantt,
                causing a minimum amount of changes to the schedule</td>

              <td data-label="WHAT STEPS DO I TAKE?" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e256 ">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_fix_overlaps.htm&amp;type=5&amp;language=en_US" target="_blank">Fix Overlaps from the Classic Dispatch Console</a>
              </td>

              <td data-label="AVAILABLE WHEN USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e259 ">&nbsp;</td>

              <td data-label="AVAILABLE WHEN NOT USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e262 ">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span>
              </td>

              <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e265 ">Dispatcher</td>

            </tr>
            <tr class="">
              <td data-label="I WANT TO…" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e253 ">Reschedule appointments that overlap with other appointments or
                absences, for one service resource’s schedule.</td>

              <td data-label="WHAT STEPS DO I TAKE?" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e256 ">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_resource_optimization_user.htm&amp;type=5&amp;language=en_US" target="_blank">Resource Schedule
                  Optimization</a>
              </td>

              <td data-label="AVAILABLE WHEN USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e259 ">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span>
              </td>

              <td data-label="AVAILABLE WHEN NOT USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e262 ">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span>
              </td>

              <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e265 ">Dispatcher</td>

            </tr>
            <tr class="">
              <td data-label="I WANT TO…" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d69808e253 ">Automatically detect and fix scheduling overlaps on the
                Gantt.</td>

              <td data-label="WHAT STEPS DO I TAKE?" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e256 ">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_fix_schedule_overlaps_flow.htm&amp;type=5&amp;language=en_US" target="_blank">Fix Schedule Overlaps flow (Beta)</a>
              </td>

              <td data-label="AVAILABLE WHEN USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e259 ">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span>
              </td>

              <td data-label="AVAILABLE WHEN NOT USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e262 ">&nbsp;</td>

              <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e265 ">Admin</td>

            </tr>
            <tr class="">
              <td data-label="WHAT STEPS DO I TAKE?" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e256 ">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_fix_overlaps.htm&amp;type=5&amp;language=en_US" target="_blank">Fix Overlaps
                  Automatically</a>
              </td>

              <td data-label="AVAILABLE WHEN USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e259 ">&nbsp;</td>

              <td data-label="AVAILABLE WHEN NOT USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e262 ">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span>
              </td>

              <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e265 ">Admin</td>

            </tr>
            <tr class="">
              <td data-label="WHAT STEPS DO I TAKE?" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e256 ">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_create_scheduling_recipe.htm&amp;type=5&amp;language=en_US" target="_blank">Scheduling Recipes</a>
              </td>

              <td data-label="AVAILABLE WHEN USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e259 ">&nbsp;</td>

              <td data-label="AVAILABLE WHEN NOT USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e262 ">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span>
              </td>

              <td data-label="PERSONA" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e265 ">Admin</td>

            </tr>
            <tr class="">
              <td data-label="I WANT TO…" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d69808e253 ">Fix overlaps while optimizing the schedule.</td>

              <td data-label="WHAT STEPS DO I TAKE?" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e256 ">Overlaps are always fixed when using enhanced <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization.htm&amp;type=5&amp;language=en_US" target="_blank">optimization</a> (Global, In-day
                or Resource Scheduling Optimization).</td>

              <td data-label="AVAILABLE WHEN USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e259 ">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span>
              </td>

              <td data-label="AVAILABLE WHEN NOT USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e262 ">&nbsp;</td>

              <td data-label="PERSONA" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d69808e265 ">Admin</td>

            </tr>
            <tr class="">
              <td data-label="WHAT STEPS DO I TAKE?" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e256 ">If you aren’t using enhanced optimization, use the Fix Overlaps
                option in the <a href="https://help.salesforce.com/s/articleView?id=service.pfs_scheduling&amp;type=5&amp;language=en_US" target="_blank">scheduling policy</a>.</td>

              <td data-label="AVAILABLE WHEN USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e259 ">&nbsp;</td>

              <td data-label="AVAILABLE WHEN NOT USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e262 ">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span>
              </td>

            </tr>
            <tr class="">
              <td data-label="I WANT TO…" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d69808e253 ">Resolve overlaps that occur when a mobile worker
                finishes an appointment late.</td>

              <td data-label="WHAT STEPS DO I TAKE?" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e256 ">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_enhanced_fix_schedule_overlaps_flow.htm&amp;type=5&amp;language=en_US" target="_blank">Fix Schedule Overlaps flow (Beta)</a>
              </td>

              <td data-label="AVAILABLE WHEN USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e259 ">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span>
              </td>

              <td data-label="AVAILABLE WHEN NOT USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e262 ">&nbsp;</td>

              <td data-label="PERSONA" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d69808e265 ">Admin</td>

            </tr>
            <tr class="">
              <td data-label="WHAT STEPS DO I TAKE?" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e256 ">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_create_scheduling_recipe.htm&amp;type=5&amp;language=en_US" target="_blank">Scheduling recipes</a>
              </td>

              <td data-label="AVAILABLE WHEN USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e259 ">&nbsp;</td>

              <td data-label="AVAILABLE WHEN NOT USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e262 ">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span>
              </td>

            </tr>
            <tr class="">
              <td data-label="I WANT TO…" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d69808e253 ">Resolve overlaps created by emergency
                appointments.</td>

              <td data-label="WHAT STEPS DO I TAKE?" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e256 ">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_resource_optimization_user.htm&amp;type=5&amp;language=en_US" target="_blank">Resource Schedule Optimization</a>
              </td>

              <td data-label="AVAILABLE WHEN USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e259 ">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span>
              </td>

              <td data-label="AVAILABLE WHEN NOT USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e262 ">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span>
              </td>

              <td data-label="PERSONA" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d69808e265 ">Admin</td>

            </tr>
            <tr class="">
              <td data-label="WHAT STEPS DO I TAKE?" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e256 ">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_create_scheduling_recipe.htm&amp;type=5&amp;language=en_US" target="_blank">Scheduling recipes</a>
              </td>

              <td data-label="AVAILABLE WHEN USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e259 ">&nbsp;</td>

              <td data-label="AVAILABLE WHEN NOT USING ENHANCED SCHEDULING AND OPTIMIZATION" class="slds-cell-wrap" style="vertical-align:top;" headers="d69808e262 ">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/resources-global/_corporate/images/checkmark.png" alt="green checkmark"></span>
              </td>

            </tr>
          </tbody>
        </table>

#### See Also

- [Fix Field Service Scheduling Overlaps from the Classic Dispatch Console](https://help.salesforce.com/s/articleView?id=service.pfs_fix_overlaps.htm&type=5&language=en_US)
- [Customize Fix Overlap Scheduling Settings](https://help.salesforce.com/s/articleView?id=service.pfs_customize_fix_overlaps.htm&type=5&language=en_US)
- [Optimize Your Field Service Schedule](https://help.salesforce.com/s/articleView?id=service.pfs_rescheduling.htm&type=5&language=en_US)
- [Reschedule Service Appointments in Field Service](https://help.salesforce.com/s/articleView?id=service.pfs_optimization.htm&type=5&language=en_US)
- [Adopt and Implement Field Service Enhanced Scheduling and Optimization](https://help.salesforce.com/s/articleView?id=service.fs_eso_overview.htm&type=5&language=en_US)