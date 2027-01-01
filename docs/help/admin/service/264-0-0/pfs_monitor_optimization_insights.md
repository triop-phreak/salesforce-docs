---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65a10bad3fd141e6a43a928283804c47d2df23240b9376987ce0f7eee11b0310
title: Gain Visibility into Optimizations with Field Service Optimization Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_monitor_optimization_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_monitor_optimization_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 139fbb6f8a8716f77fdd83c485a26f33e6e8eddae109abb4f73b0e91ebde2767
description: In Field Service, learn at a glance if a global or in-day optimization reduces travel time or improves utilization. As you refine a scheduling policy, view a snapshot of optimization results and KPI changes.
products:
  - Field Service
release: "264"
---
# Gain Visibility into Optimizations with Field Service Optimization Insights

In Field Service, learn at a glance if a global or in-day optimization reduces travel time or improves utilization. As you refine a scheduling policy, view a snapshot of optimization results and KPI changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179136e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179136e72 ">To create and edit Lightning pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179136e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179136e72 ">To add components to optimization request pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179136e72 ">
              <p>One of these custom permission sets:</p>
              <ul>
                <li>FSL Admin Permissions </li>
                <li>FSL Dispatcher Permissions </li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Insights are available for global and in-day optimization requests that complete successfully. They aren’t supported for resource schedule optimization.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Optimization Insights is not available when using Enhanced Scheduling and Optimization.

1. In **Field Service Settings** | **Optimization**, enable **Optimization Insights**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note Make sure that the [Optimization Profile](https://help.salesforce.com/articleView?id=users_profiles_apex_access.htm&language=en_US) has access to the OAASRestInsights and OAASRestHealthCheck [Apex classes](https://help.salesforce.com/articleView?id=pfs_activate_optimizer.htm&language=en_US).
2. Edit an optimization request page in Lightning App Builder.
3. From the custom managed package components, add the optimization insights components.
4. Save your changes, and activate the page if necessary.
5. Submit a global or in-day optimization.
    
    If the optimization completes successfully, insights appear on the optimization request.

There are four optimization insights components: summary (1), metrics (2), key performance indicators (3), and health check (4).

![Optimization insights shows the impact on travel and utilization.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_help_optimization_insights_health_check_3.png)

The summary component shows details about the optimization request, such as status, horizon, and territories. It displays the Time per Appointment from Field Service optimization settings, and lists Boolean filters that selected appointments in the request. As you refine a scheduling policy, the summary gives you a point-in-time snapshot of the policy, including the work rules and weighted service objectives, that produced the insights.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Some details are only available for global optimization requests.

Metrics provide an overview of scheduling information, such as how many appointments were scheduled from the pool of optimizable appointments. Optimizable appointments are unpinned and can be moved.

The KPI component displays key performance indicators by territory before and after the optimization.

 
| KPI | How the KPI is Calculated |
| --- | --- |
| Average Travel per Appointment with Homebase | Total estimated travel time, including travel from and to the resource’s home base, divided by the count of scheduled service appointments. |
| Average Travel per Appointment without Homebase | Total estimated travel time, excluding travel from and to the resource’s home base, divided by the count of scheduled service appointments. |
| Total Travel with Homebase | Total estimated travel, including travel from and to the resource’s home base, for all scheduled service appointments. |
| Total Travel without Homebase | Total estimated travel, excluding travel from and to the resource’s home base, for all scheduled service appointments |
| Total Scheduled Appointments | Count of scheduled service appointments. |
| Total Duration Scheduled | Total duration for the scheduled service appointments. |
| Utilization | Total duration and travel time for the scheduled appointments, divided by overall resource capacity. To learn how we calculate capacity, see Considerations. |
| Utilization Wrench | Total duration for the scheduled service appointments, divided by the overall resource capacity. Utilization wrench represents total direct labor. To learn how we calculate capacity, see Considerations. |

The Health Check component summarizes the results of a suite of tests and validates your data. For example, the tests check if the appointment exceeds the available time to complete or whether the required resource has the necessary skills. Before you drill down into your KPIs, make sure that all the tests passed successfully.

- For Utilization and Utilization Wrench KPIs, capacity is the total available work time from shifts and operating hours in primary territory memberships, including overtime. We subtract breaks, absences, and crew allocations; we also add or subtract availability from relocations.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note We subtract absences only if the entire absence of a resource is included in the time period of that resource's service territory membership record.
- For the Total Duration Scheduled KPI, we subtract appointments’ Scheduled Start times from Scheduled End times. For multiday appointments, we include them in the total if the appointments are completely within the horizon; for those appointments, we add the Duration fields.
- In metrics, the resource count excludes capacity-based resources and partial or full crew assignments that occur during the horizon.
- The components list metrics and KPIs by territory. For resources with secondary territory memberships, there are some nuances for allocating time to territories. For example, we allocate travel time to the territory referenced in a service appointment. We also allocate scheduled duration based on an assigned resource’s primary service territory membership.
- Optimization insights only support service appointments that have territories. Service appointments without a territory don’t affect metrics and KPIs.

#### See Also

- [Explore Metrics in Field Service Optimization Hub](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_hub_parent_page.htm&release=264.0.0&type=5 "Track the improvements that optimization made to the scheduling of service appointments across multiple territories, and learn how to get the best results from optimization.")