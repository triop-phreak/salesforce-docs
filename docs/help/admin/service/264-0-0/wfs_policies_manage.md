---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 802e24caad88eac1bffc458814807c649926a79d457b9838cf670f606fbd4cf6
title: Create and Manage Scheduling Policies in Workforce Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_policies_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_policies_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b4634a6e438d64172d70a8ded78d23b0ac00c40654c86fafdeed560355024e5
description: Scheduling policies combine work rules and service objectives to control which resources and time slots Workforce Scheduling assigns to each appointment. Work rules decide who’s eligible, and service objectives decide who’s the best fit. During scheduling and optimization, the engine applies these criteria against factors like resource skills, travel time, and urgency to make sure the right person is assigned to the right job efficiently.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Create and Manage Scheduling Policies in Workforce Scheduling

Scheduling policies combine work rules and service objectives to control which resources and time slots Workforce Scheduling assigns to each appointment. Work rules decide who’s eligible, and service objectives decide who’s the best fit. During scheduling and optimization, the engine applies these criteria against factors like resource skills, travel time, and urgency to make sure the right person is assigned to the right job efficiently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13623e65">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13623e65 ">To create, edit, or clone scheduling policies:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13623e65 ">Workforce Scheduling Admin</td>

        </tr>
      </tbody>
    </table>

A scheduling policy answers two questions each time Workforce Scheduling looks for a resource:

- Which resources and time slots are eligible? Work rules help you refine the list of candidates for a service appointment. You use work rules to set specific criteria and filter out service resources that don’t meet your needs. Work rules disqualify resources that don’t meet the appointment’s requirements, for example resources without the required skill or outside the appointment’s territory.
- Which eligible resource and time slot is the best fit? Service objectives grade the remaining candidates against your business priorities, such as minimizing travel or scheduling as soon as possible. You control which objectives matter most by assigning weights.

Learn how to create, select, and fine-tune the scheduling policies for your organization.

- **[Default Scheduling Policies in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_policies_manage_default.htm&release=264.0.0&type=5)**  
    Workforce Scheduling includes scheduling policies available by default that cover common scenarios. For field only scheduling, this includes reducing cost by minimizing travel and overtime, scheduling appointments as soon as possible, scheduling to preferred resources, and balancing scheduling so that results are sufficient across all competing preferences. For on-site only scheduling, this includes workload balancing. If you have both field and on-site scheduling enabled, all these default policies are available.
- **[Guidelines for Creating a Workforce Scheduling Policy](https://help.salesforce.com/s/articleView?id=service.wfs_policies_guidelines.htm&release=264.0.0&type=5)**  
    A well-designed scheduling policy delivers appointments to the right resources. Use these guidelines when you create a new field scheduling policy or before you copy a default policy for tuning.
- **[Create or Edit a Scheduling Policy in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_policies_manage_create.htm&release=264.0.0&type=5)**  
    You can customize the default policies or create your own.
- **[Select the Default Scheduling Policy in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_policies_manage_select_default.htm&release=264.0.0&type=5)**  
    Set the org-wide default scheduling policy that Workforce Scheduling uses when scheduling appointments. When field, or both field and on-site scheduling is enabled, Cost Optimized is the default policy.
- **[Fine-Tune a Workforce Scheduling Policy](https://help.salesforce.com/s/articleView?id=service.wfs_policies_tuning.htm&release=264.0.0&type=5)**  
    In scheduling policies, you set weights to service objectives. These weights represent the importance of each objective when the engine generates an optimal schedule. You can fine-tune the weights through an iterative tuning process to set weight values in your scheduling policy that closely align with your business KPIs.

#### See Also

- [Guidelines for Creating a Workforce Scheduling Policy](https://help.salesforce.com/s/articleView?id=service.wfs_policies_guidelines.htm&release=264.0.0&type=5 "A well-designed scheduling policy delivers appointments to the right resources. Use these guidelines when you create a new field scheduling policy or before you copy a default policy for tuning.")
- [Fine-Tune a Workforce Scheduling Policy](https://help.salesforce.com/s/articleView?id=service.wfs_policies_tuning.htm&release=264.0.0&type=5 "In scheduling policies, you set weights to service objectives. These weights represent the importance of each objective when the engine generates an optimal schedule. You can fine-tune the weights through an iterative tuning process to set weight values in your scheduling policy that closely align with your business KPIs.")
- [Create and Manage Service Objectives in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_service_objectives_manage.htm&release=264.0.0&type=5 "Add service objectives to a scheduling policy to represent your business priorities. The scheduling engine grades candidate schedules against the objectives you assign and their relative weights.")
- [Create and Manage Work Rules in Workforce Scheduling](https://help.salesforce.com/s/articleView?id=service.wfs_work_rules_manage.htm&release=264.0.0&type=5 "Work rules filter candidates for a service appointment by rejecting service resources that violate any rule. Every scheduling policy uses work rules to filter candidates before service objectives grade them.")