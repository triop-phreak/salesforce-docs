---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aaac88ac532b826e918254e99e56394d68be21b61673a830f116c8f9d1a30f60
title: Create and Manage Field Service Scheduling Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dacc2331a211e13e8a8e1ee5b86a1b58daec97cb1d5ae6e2bcfbca18433bb8d3
description: Scheduling policies in Salesforce Field Service define the rules and objectives (scheduling priorities) for assigning work to service resources. These policies optimize resource allocation by considering factors such as resource skills, job proximity, and urgency, to make sure the right person is assigned to the right job efficiently. By considering scheduling preferences such as minimizing travel time, scheduling as early as possible, and prioritizing preferred resources, scheduling policies improve operational efficiency and customer satisfaction.
products:
  - Field Service
release: "264"
---
# Create and Manage Field Service Scheduling Policies

Scheduling policies in Salesforce Field Service define the rules and objectives (scheduling priorities) for assigning work to service resources. These policies optimize resource allocation by considering factors such as resource skills, job proximity, and urgency, to make sure the right person is assigned to the right job efficiently. By considering scheduling preferences such as minimizing travel time, scheduling as early as possible, and prioritizing preferred resources, scheduling policies improve operational efficiency and customer satisfaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

To further increase the effectiveness of scheduling policies, you can optimize towards various industry-specific KPIs by incorporating data from outside Field Service in your Salesforce org as well as data from external sources. For example, you can configure service objectives and work rules in your scheduling policy to reference asset data for preventative maintenance use cases, pipeline data for sales support, marketing data for campaign alignment, and customer engagement data for personalized service. In this way, you can transform your scheduling policies into strategic tools to drive revenue, improve customer retention, optimize costs, enhance customer satisfaction, and achieve broader business goals beyond basic efficiency. For an example use case on how to combine the ASAP objective with Relevance Groups to prioritize scheduling service appointments for high-value customers, see [ASAP Service Objectives](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_asap.htm&type=5&language=en_US).

Scheduling policies are made up of two elements:

- Work rules help you refine the list of candidates for a service appointment. You can use work rules to set specific criteria and filter out service resources that don’t meet your needs.
- Service objectives reflect your business’s scheduling priorities. You can weight each objective to indicate its level of importance.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note The Service Resource Availability work rule, and the Earliest Start Permitted and Due Date Match Time work rules are mandatory for all scheduling policies.

## Standard Scheduling Policies

Field Service includes four standard scheduling policies. You can customize these policies or create your own.

 
| Scheduling Policy | Description |
| --- | --- |
| Customer First | Balances great customer service with travel minimization. Appointments are graded first by the customer’s selection of a preferred employee and then by the ability to schedule the appointment as soon as possible. Travel minimization is the second priority. |
| High Intensity | Typically used in times of high service volumes, like a storm scenario, where your need for employee productivity is higher priority than customer preferences. |
| Soft Boundaries | Identical to the Customer First policy, but allows the sharing of employees between territories to enhance service coverage. |
| Emergency | Used with the Emergency Chatter action to dispatch emergency service appointments. |

## Manage Scheduling Policies

Create and manage scheduling policies from Guided Setup or the Scheduling Policies tab. To open Guided Setup, from the App Launcher, find and open the **Field Service Admin** app. Click **Field Service Settings** | **Go to Guided Setup** | **Customize Scheduling Policies**. Check your page layout settings before you begin; sometimes fields need to be added to your layout.

Outside of Guided Setup, you can view a policy’s work rules and weighted service objectives in its related lists.

![High Intensity scheduling policy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/pfs_scheduling_policy.png)

## Apply a Scheduling Policy

You can apply a scheduling policy to your scheduling process in several ways.

 
| Action | Steps |
| --- | --- |
| Select a policy for scheduled optimization jobs | From the App Launcher, find and open the **Field Service Admin** app, and then click the **Field Service Settings** tab. Then, click **Optimization** | **Scheduled Jobs**. Update the Scheduling Policy field on any scheduled job to list your preferred policy. |
| Select a default scheduling policy for scheduling from the Classic Dispatch Console | From the App Launcher, find and open the **Field Service Admin** app, and then click the **Field Service Settings** tab. Click **Dispatcher Console UI** and update the Default scheduling policy field. |
| Select a default scheduling policy for the Book Appointment and Candidates actions | From the App Launcher, find and open the **Field Service Admin** app, and then click the **Field Service Settings** tab. Click **Global Actions** | **Appointment Booking** and update the Default scheduling policy field. |
| Select a policy in the Classic Dispatch Console appointment list | The Policy field in the appointment list shows the default Classic Dispatch Console scheduling policy, but can be updated before a dispatcher optimizes the schedule. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note To automatically schedule a service appointment, select a scheduling policy using the Scheduling Policy Used field. Then select the checkbox for Auto Schedule. If the Scheduling Policy Used field is blank, Field Service uses your org's default scheduling policy.

## Scheduling Policy Fields

Scheduling policies have the following fields. Sometimes they need to be added to your page layouts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90830e336">Field Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90830e339">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90830e336 ">Commit Mode</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90830e339 ">Define what happens when a dispatcher or scheduling operation makes a change to
              the schedule that conflicts with an ongoing global, in-day, or resource schedule
              optimization process. Select <kbd>Always Commit</kbd> or
              <kbd>Rollback</kbd>. See <a href="https://help.salesforce.com/s/articleView?id=service.pfs_manage_opt_conflicts_handle_conflicts.htm&amp;type=5&amp;language=en_US" target="_blank">Handle Conflicts During Optimization</a>.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90830e336 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90830e339 ">Description of the policy.</td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90830e336 ">Fix Overlaps</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90830e339 ">
              <p>(Checkbox) If this option is selected, any existing appointment overlaps are
                addressed during in-day or global optimization. The way the overlap is addressed
                depends on:</p>
              <ul>
                <li>The start time and priority of the overlapping appointments.</li>

                <li>Whether either appointment has a pinned status. To choose which appointments
                  are pinned (excluded from rescheduling) during optimization, from the Field
                  Service Settings tab, click <span class="menucascade"><strong class="uicontrol">Optimization</strong> | <strong class="uicontrol">Logic</strong></span>.</li>

              </ul>
              <p><strong class="uicontrol">Fix Overlaps</strong> in global optimization and in-day
                optimization addresses only overlaps between service appointments and ignores
                overlaps with Resource Absences.</p>
              <p>If <strong class="uicontrol">Fix Overlaps</strong>
                isn’t selected, overlaps are left as is.</p>
              <p style="margin-bottom:0;">When you're using Enhanced
                Scheduling and Optimization, the fix Overlaps option isn't relevant, because
                overlaps are always resolved if the overlapping service appointments aren’t
                pinned.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90830e336 ">In-Day Optimization</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90830e339 ">(Checkbox) If this option is selected, the scheduling policy uses <a href="https://help.salesforce.com/s/articleView?id=service.pfs_in_day_optimization.htm&amp;type=5&amp;language=en_US" target="_blank">in-day optimization</a> rather than global
              optimization. Policies that use global optimization run for several hours, while
              in-day policies run for up to 5 minutes for Enhanced Scheduling and Optimization and
              up to 10 minutes if you’re not using Enhanced Scheduling and Optimization. This
              approach makes it ideal for dispatchers to handle last-minute changes. Dispatchers
              select in-day optimization scheduling policies when optimizing their team’s schedule
              for one or more service territories on the day of service. You can also schedule to
              run in-day optimization automatically several times a day by using a scheduled job
              with an in-day optimization scheduling policy. </td>

          </tr>
          <tr class="">
            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d90830e336 ">Scheduling Policy Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90830e339 ">Name of the policy. If you select In-Day Optimization, we recommend adding
              “In-Day” to the name of this policy for easy identification when creating jobs and
              when optimizing from the Classic Dispatch Console.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Several [fix overlap features](https://help.salesforce.com/s/articleView?id=service.pfs_fix_overlaps_parent.htm&type=5&language=en_US) are available in Field Service.

- **[Guidelines for Setting Up a Scheduling Policy](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_guidelines.htm&release=264.0.0&type=5)**  
    To automate a schedule, you must first configure a scheduling policy that reflects your business's scheduling requirements and preferences. Learn how to create a scheduling policy.
- **[Fine-Tune the Scheduling Policy](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_tuning.htm&release=264.0.0&type=5)**  
    In scheduling policies, you set weights to service objectives. These weights represent the importance of each objective when the engine generates an optimal schedule. You can fine-tune the weights through an iterative tuning process to set weight values in your scheduling policy that closely align with your business KPIs.