---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f87bea093a50a1e035468c727d7a494810a75c7f2c32413c773cfcd5a4fc4f3e
title: Create and Manage Field Service Objectives
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_theory_service_objectives.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa8621a98ea1f3a21f0e2eb8a41dea6a2b56996c30b1e98636afe4de540ee158
description: Represent your KPIs and scheduling goals by adding service objectives to your scheduling policy. You can weight each objective in the scheduling policy to indicate its importance to your business needs, relative to other objectives.
products:
  - Field Service
release: "264"
---
# Create and Manage Field Service Objectives

Represent your KPIs and scheduling goals by adding service objectives to your scheduling policy. You can weight each objective in the scheduling policy to indicate its importance to your business needs, relative to other objectives.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If a user doesn’t see a particular service objective record type, they need record type access. To assign record types to users in profiles or permission sets, see [how record type access is specified](https://help.salesforce.com/s/articleView?id=platform.permissions_record_type_access.htm&type=5&language=en_US).

When a scheduling service creates a schedule, it scores each schedule that it evaluates by using the objectives listed in your scheduling policy. The weight of each objective determines how much each objective influences the final score.

Each objective has a scale that defines the best and worst-case scenarios. For example, in the Minimize Travel objective, the best-case scenario is no travel. The worst-case scenario is 2 or more hours of travel. Travel time is graded across this scale to determine its value, such that 1 hour of travel is 50% of the scale. The derived grade is multiplied by the weighting defined in the scheduling policy to determine the score for that objective. The sum of these scores for each service objective produces a resulting score for that schedule, which is evaluated against other versions of the schedule.

Optimization uses different mechanisms to calculate scores based on the optimization engine type. When you’re using Enhanced Scheduling and Optimization, the engine scores a schedule by using penalties. For example, the penalty for scheduling an appointment with 2 hours of added travel time is higher than the penalty for scheduling an appointment with 1 hour of added travel time. The goal is to find a schedule with the least penalty points.

When you’re not using Enhanced Scheduling and Optimization, the engine scores the schedule in an opposite manner, by using rewards. For example, the reward of scheduling an appointment with 2 hours of added travel time is less than the reward of scheduling an appointment with 1 hour of added travel time. The goal is to find a schedule with the highest reward points.

To learn the difference in how each type of engine scores the schedule, refer to the specific service objective page.

Create and manage service objectives from the Service Objectives tab. Add service objectives to a scheduling policy from the Customize Scheduling Policies page in Guided Setup or the Scheduling Policy Objectives related list on a policy.

When you create a service objective, select a record type to define the category that the objective falls into. The following categories are available.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:30%">
        <col style="width:70%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68394e110">Objective Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68394e113">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Objective Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e110 "><a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_asap.htm&amp;release=264.0.0&amp;type=5" title="Use the Field Service ASAP objective to instruct the scheduling engine to prioritize scheduling an appointment at the earliest possible time. Scheduling appointments as soon as possible improves customer satisfaction and SLA adherence and allows for a more utilized schedule with less resource idle time.">ASAP</a></td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e113 ">
            <p style="margin-bottom:0;">Prefer scheduling an appointment as soon as possible.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objective Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e110 "><a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_group_nearby.htm&amp;release=264.0.0&amp;type=5" title="Use the Field Service Group Nearby Appointments service objective to reduce the number of mobile workers assigned to the same area on a given day. This objective ensures mobile workers maximize their presence in high-volume areas by completing all appointments within a specific area before moving to the next. It’s ideal for organizations with a large number of appointments per mobile worker, where multiple workers typically start from the same home base and cover the same geographical areas.">Group Nearby
              Service Appointments</a></td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e113 ">Prefer reducing the number of service resources working at nearby appointments on
            a given day.</td>

        </tr>
        <tr class="">
          <td data-label="Objective Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e110 "><a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_min_gaps.htm&amp;release=264.0.0&amp;type=5" title="Use the Field Service Minimize Gaps objective to reduce idle time between service appointments and improve resource productivity.">Minimize
              Gaps</a></td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e113 ">Reduces idle time between service appointments.</td>

        </tr>
        <tr class="">
          <td data-label="Objective Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e110 "><a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_min_overtime.htm&amp;release=264.0.0&amp;type=5" title="Use the Field Service Minimize Overtime objective to reduce the duration of time that service appointments are scheduled into extended hours. Scheduling during overtime hours is generally less desirable than during standard working hours because overtime usually comes at a higher cost and causes strain on service resources.">Minimize
              Overtime</a></td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e113 ">Reduce the duration of time service appointments are scheduled into extended
            hours.</td>

        </tr>
        <tr class="">
          <td data-label="Objective Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e110 "><a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_min_travel.htm&amp;release=264.0.0&amp;type=5" title="Use the Field Service Minimize Travel objective to reduce the total amount of travel time added to the schedule to maximize productivity and profitability.">Minimize
              Travel</a></td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e113 ">Reduce the total amount of travel time added to the schedule.</td>

        </tr>
        <tr class="">
          <td data-label="Objective Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e110 "><a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_pref_resource.htm&amp;release=264.0.0&amp;type=5" title="Use the Field Service Preferred Resource objective to prefer scheduling service appointments to service resources indicated as preferred for the respective accounts, assets, locations, work orders, and work order line items. Customers can prefer certain resources to be assigned to their appointment over others for various reasons, such as a service resource’s familiarity with the location or a previous great customer experience with a specific individual.">Preferred Resource</a></td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e113 ">Prefer scheduling appointments to resources indicated as preferred for the
            respective accounts, assets, locations, work orders, and work order line
            items.</td>

        </tr>
        <tr class="">
          <td data-label="Objective Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e110 "><a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_resource_priority.htm&amp;release=264.0.0&amp;type=5" title="Use the Field Service Resource Priority objective to assign a priority value to rank service resources. This priority value indicates which service resources to prioritize for scheduling over others. Prioritizing resources can be used in scenarios such as preferring to schedule appointments to internal resources over contractor resources.">Resource Priority</a></td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e113 ">Assign a priority value to service resources to indicate which service resources
            to prioritize for scheduling over others.</td>

        </tr>
        <tr class="">
          <td data-label="Objective Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e110 "><a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_same_site.htm&amp;release=264.0.0&amp;type=5" title="Use the Field Service Same Site objective to make sure a minimal number of mobile workers visit the same location by scheduling service appointments located at the same site together. For example, scheduling appointments for the same location with the same service resource can save time and effort and can eliminate the need for multiple trips.">Same
              Site</a></td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e113 ">
            <p>Emphasize the need for a minimal number of mobile workers to visit the same
              location by having the optimization services group service appointments located at the
              same site. </p>
            <p style="margin-bottom:0;">This objective applies only when you’re using Enhanced Scheduling and
              Optimization.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objective Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e110 "><a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_skill_level.htm&amp;release=264.0.0&amp;type=5" title="Use the Field Service Skill Level objective to prefer scheduling appointments to service resources depending on how proficient they are at a specific skill.">Skill
              Level</a></td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e113 ">Prefer scheduling appointments to service resources depending on how proficient
            they are for the skill level.</td>

        </tr>
        <tr class="">
          <td data-label="Objective Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e110 "><a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_skill_preference.htm&amp;release=264.0.0&amp;type=5" title="Use the Field Service Skill Preference objective to prefer a service resource with a skill that is indicated as a higher priority than others on the work order or work order line item within the same skill type.">Skill Preference</a></td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d68394e113 ">
            <p>Prefer scheduling appointments to service resources with a skill type that is a
              higher priority.</p>
            <p style="margin-bottom:0;">This objective applies only when you’re using Enhanced Scheduling
              and Optimization.</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[ASAP Service Objective](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_asap.htm&release=264.0.0&type=5)**  
    Use the Field Service ASAP objective to instruct the scheduling engine to prioritize scheduling an appointment at the earliest possible time. Scheduling appointments as soon as possible improves customer satisfaction and SLA adherence and allows for a more utilized schedule with less resource idle time.
- **[Group Nearby Appointments Service Objective](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_group_nearby.htm&release=264.0.0&type=5)**  
    Use the Field Service Group Nearby Appointments service objective to reduce the number of mobile workers assigned to the same area on a given day. This objective ensures mobile workers maximize their presence in high-volume areas by completing all appointments within a specific area before moving to the next. It’s ideal for organizations with a large number of appointments per mobile worker, where multiple workers typically start from the same home base and cover the same geographical areas.
- **[Minimize Gaps Service Objective](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_min_gaps.htm&release=264.0.0&type=5)**  
    Use the Field Service Minimize Gaps objective to reduce idle time between service appointments and improve resource productivity.
- **[Minimize Overtime Service Objective](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_min_overtime.htm&release=264.0.0&type=5)**  
    Use the Field Service Minimize Overtime objective to reduce the duration of time that service appointments are scheduled into extended hours. Scheduling during overtime hours is generally less desirable than during standard working hours because overtime usually comes at a higher cost and causes strain on service resources.
- **[Minimize Travel Service Objective](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_min_travel.htm&release=264.0.0&type=5)**  
    Use the Field Service Minimize Travel objective to reduce the total amount of travel time added to the schedule to maximize productivity and profitability.
- **[Preferred Resource Service Objective](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_pref_resource.htm&release=264.0.0&type=5)**  
    Use the Field Service Preferred Resource objective to prefer scheduling service appointments to service resources indicated as preferred for the respective accounts, assets, locations, work orders, and work order line items. Customers can prefer certain resources to be assigned to their appointment over others for various reasons, such as a service resource’s familiarity with the location or a previous great customer experience with a specific individual.
- **[Resource Priority Service Objective](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_resource_priority.htm&release=264.0.0&type=5)**  
    Use the Field Service Resource Priority objective to assign a priority value to rank service resources. This priority value indicates which service resources to prioritize for scheduling over others. Prioritizing resources can be used in scenarios such as preferring to schedule appointments to internal resources over contractor resources.
- **[Same Site Service Objective](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_same_site.htm&release=264.0.0&type=5)**  
    Use the Field Service Same Site objective to make sure a minimal number of mobile workers visit the same location by scheduling service appointments located at the same site together. For example, scheduling appointments for the same location with the same service resource can save time and effort and can eliminate the need for multiple trips.
- **[Skill Level Service Objective](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_skill_level.htm&release=264.0.0&type=5)**  
    Use the Field Service Skill Level objective to prefer scheduling appointments to service resources depending on how proficient they are at a specific skill.
- **[Skill Preference Service Objective](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_skill_preference.htm&release=264.0.0&type=5)**  
    Use the Field Service Skill Preference objective to prefer a service resource with a skill that is indicated as a higher priority than others on the work order or work order line item within the same skill type.

#### See Also

- [Create and Manage Field Service Work Rules](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules.htm&release=264.0.0&type=5 "Work rules refine the list of candidates for a service appointment by rejecting service resources that violate any rule. Add work rules to any Field Service scheduling policy to guide schedule optimization.")
- [Create and Manage Field Service Scheduling Policies](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling.htm&release=264.0.0&type=5 "Scheduling policies in Salesforce Field Service define the rules and objectives (scheduling priorities) for assigning work to service resources. These policies optimize resource allocation by considering factors such as resource skills, job proximity, and urgency, to make sure the right person is assigned to the right job efficiently. By considering scheduling preferences such as minimizing travel time, scheduling as early as possible, and prioritizing preferred resources, scheduling policies improve operational efficiency and customer satisfaction.")
- [Fine-Tune the Scheduling Policy](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_tuning.htm&type=5&language=en_US)