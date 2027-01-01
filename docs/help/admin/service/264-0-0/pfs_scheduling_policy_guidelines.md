---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33a2c11ccaabe0a5ac06ad038ad7c2469e91ec592846cb1ea2d5ff990d1765b3
title: Guidelines for Setting Up a Scheduling Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_scheduling_policy_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53bfee057d194dfc45c904e7ad77854f48b4521f7414a38aa20c59cd311675ba
description: To automate a schedule, you must first configure a scheduling policy that reflects your business's scheduling requirements and preferences. Learn how to create a scheduling policy.
products:
  - Field Service
release: "264"
---
# Guidelines for Setting Up a Scheduling Policy

To automate a schedule, you must first configure a scheduling policy that reflects your business's scheduling requirements and preferences. Learn how to create a scheduling policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

To create an effective scheduling policy, follow the process covered in this topic.

- [Defining your Requirements for Scheduling with Work Rules](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_guidelines.htm&release=264.0.0&type=5)
- [Defining your Preferences for Scheduling with Service Objectives](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_guidelines.htm&release=264.0.0&type=5)
- [Ranking the Selected Service Objectives](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_guidelines.htm&release=264.0.0&type=5)
- [Determining Relative Importance of Service Objectives](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_guidelines.htm&release=264.0.0&type=5)
- [Setting Service Objective Weights](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_guidelines.htm&release=264.0.0&type=5)
- [Testing Schedule Policy Effectiveness Through Simulation](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_guidelines.htm&release=264.0.0&type=5)

## Defining your Requirements for Scheduling with Work Rules

To create a valid schedule, you must define the rules that scheduling must follow. Consider factors such as when to schedule breaks during the day and what criteria from the work order or service appointment to match to a service resource. Also, consider the date and time constraints for the appointment. Work rules help reduce the complexity of the scheduling problem by reducing the number of candidates, allowing the engine to focus on the best solutions. For example, you can limit the radius that a service resource can travel.

To find out how to configure work rules to meet your business’s scheduling requirements, see [Field Service work rules](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules.htm&type=5&language=en_US).

To get started on configuring work rules, review some scenarios.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:35.48081037337451%">
          <col style="width:64.51918962662549%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104248e145">SCHEDULING REQUIREMENTS SCENARIOS</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104248e148">CONFIGURATION CONSIDERATIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="SCHEDULING REQUIREMENTS SCENARIOS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e145 ">
              <ul>
                <li>Do work orders require service resources with relevant skills?</li>

                <li>Do work orders require service resources with specific proficiency
                  levels?</li>

              </ul>
            </td>

            <td data-label="CONFIGURATION CONSIDERATIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e148 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_match_skills.htm&amp;type=5&amp;language=en_US" target="_blank">Match Skills work
                  rule</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_extended_match.htm&amp;type=5&amp;language=en_US" target="_blank">Extended Match work
                  rule</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SCHEDULING REQUIREMENTS SCENARIOS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e145 ">
              <ul>
                <li>Work orders have other factors besides skills that must be considered. For
                  example, are service resources assigned specific postal codes they can
                  service?</li>

              </ul>
            </td>

            <td data-label="CONFIGURATION CONSIDERATIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e148 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_match_boolean.htm&amp;type=5&amp;language=en_US" target="_blank">Match Boolean work
                  rule</a>
              </p>
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_match_skills.htm&amp;type=5&amp;language=en_US" target="_blank">Match Skills work
                  rule</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_extended_match.htm&amp;type=5&amp;language=en_US" target="_blank">Extended Match work
                  rule</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SCHEDULING REQUIREMENTS SCENARIOS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e145 ">
              <ul>
                <li>Service resources require break(s) throughout the day.</li>

                <li>What time should Service Resources take a break in the day?</li>

                <li>Are there multiple break times within a day?</li>

              </ul>
            </td>

            <td data-label="CONFIGURATION CONSIDERATIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e148 ">
              <p>
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_service_resource_availability.htm&amp;type=5&amp;language=en_US" target="_blank">Service Resource Availability
                  work rule</a>
              </p>
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rule_entry_service_resource_availability.htm&amp;type=5&amp;language=en_US" target="_blank">Work Rule Entry: Service
                  Resource Availability</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SCHEDULING REQUIREMENTS SCENARIOS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e145 ">
              <ul>
                <li>Can I schedule work in overtime periods to service resources?</li>

              </ul>
            </td>

            <td data-label="CONFIGURATION CONSIDERATIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e148 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_service_resource_availability.htm&amp;type=5&amp;language=en_US" target="_blank">Service Resource Availability
                  work rule</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SCHEDULING REQUIREMENTS SCENARIOS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e145 ">
              <ul>
                <li>Can a service resource travel outside working hours or only within working
                  hours?</li>

              </ul>
            </td>

            <td data-label="CONFIGURATION CONSIDERATIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e148 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_service_resource_availability.htm&amp;type=5&amp;language=en_US" target="_blank">Service Resource Availability
                  work rule</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SCHEDULING REQUIREMENTS SCENARIOS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e145 ">
              <ul>
                <li>Is there a maximum number of service appointments or duration of service
                  appointments that can be assigned in a day per service resource?</li>

              </ul>
            </td>

            <td data-label="CONFIGURATION CONSIDERATIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e148 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_count.htm&amp;type=5&amp;language=en_US" target="_blank">Count work rule</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SCHEDULING REQUIREMENTS SCENARIOS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e145 ">
              <ul>
                <li>Can I require a specific service resource be assigned to a work order?</li>

              </ul>
            </td>

            <td data-label="CONFIGURATION CONSIDERATIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e148 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_required_resources.htm&amp;type=5&amp;language=en_US" target="_blank">Required Resources work
                  rule</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SCHEDULING REQUIREMENTS SCENARIOS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e145 ">
              <ul>
                <li>Can I require a specific service resource not be assigned to a work
                  order?</li>

              </ul>
            </td>

            <td data-label="CONFIGURATION CONSIDERATIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e148 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_excluded_resources.htm&amp;type=5&amp;language=en_US" target="_blank">Excluded Resources work
                  rule</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SCHEDULING REQUIREMENTS SCENARIOS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e145 ">
              <ul>
                <li>My customer has specific times for service calls. How do I make sure those
                  times are considered during scheduling?</li>

              </ul>
            </td>

            <td data-label="CONFIGURATION CONSIDERATIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e148 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_visiting_hours.htm&amp;type=5&amp;language=en_US" target="_blank">Service Appointment Visiting
                  Hour work rule</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SCHEDULING REQUIREMENTS SCENARIOS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e145 ">
              <ul>
                <li>How do I ensure crew resources get scheduled work?</li>

              </ul>
            </td>

            <td data-label="CONFIGURATION CONSIDERATIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e148 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_service_crew_resources_availability.htm&amp;type=5&amp;language=en_US" target="_blank">Service Crew Resources
                  Availability work rule</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SCHEDULING REQUIREMENTS SCENARIOS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e145 ">
              <ul>
                <li>Do service appointments have arrival windows that indicate what time a service
                  resource must arrive?</li>

              </ul>
            </td>

            <td data-label="CONFIGURATION CONSIDERATIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e148 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_match_time.htm&amp;type=5&amp;language=en_US" target="_blank">Match Time work
                  rule</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SCHEDULING REQUIREMENTS SCENARIOS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e145 ">
              <ul>
                <li>Is there a maximum distance a service resource can travel from their starting
                  location?</li>

                <li>What can I do to help with travel costs across a large service territory?</li>

              </ul>
            </td>

            <td data-label="CONFIGURATION CONSIDERATIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e148 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_max_travel_home.htm&amp;type=5&amp;language=en_US" target="_blank">Maximum Travel from Home work
                  rule</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SCHEDULING REQUIREMENTS SCENARIOS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e145 ">
              <ul>
                <li>How can I assign specific types of work to a service resource during a portion
                  or the full day?</li>

              </ul>
            </td>

            <td data-label="CONFIGURATION CONSIDERATIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e148 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_designated_work.htm&amp;type=5&amp;language=en_US" target="_blank">TimeSlot Designated work
                  rule</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SCHEDULING REQUIREMENTS SCENARIOS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e145 ">
              <ul>
                <li>I want to ensure service resources are assigned work only into their primary
                  or relocated service territory?</li>

              </ul>
            </td>

            <td data-label="CONFIGURATION CONSIDERATIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e148 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_match_territory.htm&amp;type=5&amp;language=en_US" target="_blank">Match Territory work
                  rule</a>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="SCHEDULING REQUIREMENTS SCENARIOS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e145 ">
              <ul>
                <li>I want to assign work to a service resource’s primary and secondary service
                  territories.</li>

              </ul>
            </td>

            <td data-label="CONFIGURATION CONSIDERATIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d104248e148 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_working_territories.htm&amp;type=5&amp;language=en_US" target="_blank">Working Territories work
                  rule</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note The Service Resource Availability work rule, and the Earliest Start Permitted and Due Date Match Time work rules are mandatory for all scheduling policies.

## Defining your Preferences for Scheduling with Service Objectives

After you’ve defined a valid schedule using work rules, you need to define what your preferences are for an optimal schedule. For example, given a set of possible valid schedules, which schedule does Field Service choose based on scheduling preferences?

Consider factors such as minimizing travel, reducing overtime, and scheduling as soon as possible. Go through the [Service objectives](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives.htm&type=5&language=en_US) to find out how to configure objectives to meet your business’s scheduling requirements. Try to include only those service objectives that are important to your business to avoid overcomplicating your scheduling criteria.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Use a scheduling policy without service objectives to improve performance if you aren’t using slot grades in Appointment Booking. If you’re using Enhanced Scheduling and Optimization, booking appointments with a scheduling policy that doesn’t have service objectives is called gradeless appointment booking. In this case, appointment booking finds the first eligible candidate for each slot without having to grade all the possible options. When you’re not using Enhanced Scheduling and Optimization, appointment booking grades all the possible options. However, if you don’t have service objectives in the scheduling policy, the processing time is shorter.

## Ranking the Selected Service Objectives

After you’ve defined a valid schedule using work rules, you need to define what your preferences are for an optimal schedule. For example, given a set of possible valid schedules, which schedule does Field Service choose based on scheduling preferences?

The next step is to prioritize your scheduling preferences. Rank the service objectives from most important to least important. Some can be similar in importance, but consider which preference is more desirable if all other factors remain the same.

For example:

 
| Service Objective | Rank |
| --- | --- |
| Minimize Travel | 2 |
| Schedule ASAP | 3 |
| Preferred Resources | 1 |

Compare rankings with other service managers and discuss any differences to understand the reasons behind them.

## Determining Relative Importance of Service Objectives

If you know which service objectives are most important, you can go a step further to determine how much more important a service objective is over another. For example, minimizing travel can be more important than scheduling as soon as possible, but that’s not necessarily always true.

For example, scheduling an appointment tomorrow can add 30 minutes of travel, but if you schedule the same appointment today to fill in an available gap in the schedule, it can add 45 minutes of travel. While scheduling the appointment tomorrow does save on travel time, you can prefer to schedule the service appointment today with slightly more travel so the service resource isn't left idle.

Understanding how much more important one service objective is over another would helps define the actual values of the service objective weights.

## Setting Service Objective Weights

There are many ways to derive service objective weights in a scheduling policy. A simple method is to use an allocation system. This approach gives you a starting point for your weights and helps you understand the trade-offs between scheduling objectives and how the weight, or sum of weights, can affect each objective.

First, decide how many points you can distribute. Let's use 500 points. (If you're not using Enhanced Scheduling and Optimization, choose a maximum value of 500 to make sure the sum of the weights of all the objectives doesn't go over 500. Then, weight points on each service objective based on how important it is to your business. You must distribute all the points.

Here’s an example of how to distribute points based on how you ranked your service objectives and how important each service objective is.

 
| Service Objective | Weight |
| --- | --- |
| Minimize Travel | 210 |
| Schedule ASAP | 50 |
| Preferred Resources | 240 |

Here's an example of how you choose these values.

- Scheduling an appointment to a preferred resource is most important to my business, even if it’s at the expense of longer travel and scheduling at a later time rather than earlier.
- The best case scenario for minimizing travel is if there’s is zero travel and the best case scenario for scheduling as soon as possible (ASAP) is scheduling right now. If an appointment can be scheduled right now with zero travel, I'd rather that option than scheduling to a preferred resource. Adding up the combined weight of Minimize Travel and Schedule ASAP (210+50=260) is more than the bonus of scheduling the appointment to a preferred resource (260>240).
- My business prefers to minimize travel over scheduling an appointment as soon as possible since we want to reduce the travel time and the time not spent being productive. However, if traveling to a service appointment today isn't too bad, I don’t mind scheduling it today to get it done earlier rather than waiting to save some travel time tomorrow.

## Testing Schedule Policy Effectiveness Through Simulation

It’s important to understand that there’s no one solution for balancing service objective weights that will solve all scenarios and businesses when it comes to a non-deterministic problem like workforce scheduling. Going through a process to tune a schedule policy helps you understand the schedule quality results for different scenarios and come up with a schedule policy that reacts to differing needs.

The best way to evaluate the effectiveness of a scheduling policy is to try it out and measure the results. See [Fine-Tune the Scheduling Policy](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_tuning.htm&type=5&language=en_US) for a methodology on how to perform optimization simulations.

Review the Gantt in the Classic Dispatch Console to inspect the schedule created by the optimizer. Does it make sense? Did service appointments get scheduled to the right service resources and time? If not, review the work rules in your scheduling policy to see if something needs to be added or updated.

![Guidelines for Effective Schedule Automation and Optimization in Field Service](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/sched_policy_effectiveness.png)

If the service appointment assignments are correct, you can then evaluate the quality of the schedule.

Use [Optimization Hub](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_hub_parent_page.htm&type=5&language=en_US) (when you’re using Enhanced Scheduling and Optimization) or [Optimization Insights](https://help.salesforce.com/s/articleView?id=service.pfs_monitor_optimization_insights.htm&type=5&language=en_US) (when you’re not using Enhanced Scheduling and Optimization) to measure the results of optimization. These results represent your baseline.

Unless you were lucky with choosing the service objective weight values, there’s usually room for improvement. Change the weight values slightly while keeping the total sum of weights the same and rerun the simulation. Are the results better or worse? Continue this process until you’re satisfied with the results.

![Guidelines for Effective Schedule Automation and Optimization in Field Service](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/sched_policy_effectiveness_sim.png)

#### See Also

- [Create and Manage Field Service Scheduling Policies](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling.htm&type=5&language=en_US)
- [Create and Manage Field Service Work Rules](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules.htm&type=5&language=en_US)
- [Create and Manage Field Service Objectives](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives.htm&type=5&language=en_US)
- [Create Relevance Groups](https://help.salesforce.com/s/articleView?id=service.pfs_relevance_groups.htm&type=5&language=en_US)