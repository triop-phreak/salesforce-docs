---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bfb1511fd1efb97358e02e3cb9f08d964f1cb35c1849e18e4b7f9eed30dcb43
title: Create Relevance Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_relevance_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_relevance_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b0c67edaa6d56f27c839280c172ee1ee3a73750b850b77b8d67a6c440badf2c
description: Use relevance groups to apply work rules and service objectives to certain groups of appointments or service territory members. You can apply different logic based on types of work and service resources within one scheduling policy. For example, use relevance groups to enforce your company policy on breaks and travel time for full-time versus part-time employees. Relevance groups can also use data insights from across your Salesforce org to improve scheduling. For example, use relevance groups to prioritize technicians with specific skills for high-priority accounts, or assign resources based on asset criticality or customer sentiment.
products:
  - Field Service
release: "264"
---
# Create Relevance Groups

Use relevance groups to apply work rules and service objectives to certain groups of appointments or service territory members. You can apply different logic based on types of work and service resources within one scheduling policy. For example, use relevance groups to enforce your company policy on breaks and travel time for full-time versus part-time employees. Relevance groups can also use data insights from across your Salesforce org to improve scheduling. For example, use relevance groups to prioritize technicians with specific skills for high-priority accounts, or assign resources based on asset criticality or customer sentiment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

You can base a relevance group on any standard or custom Boolean (true or false) field for service appointments or service territory members. All Boolean fields from the Service Appointment and Service Territory Member objects are available for selection in the Relevance Group dropdown. When you create a work rule or service objective, select a field to limit the scope of the rule or objective.

To use relevance groups, add the relevance group Visualforce pages to your work rule and service objective page layouts.

1. In the layout editor, open a work rule or service objective page layout—for example, the Match Boolean work rule page.
2. Select **Visualforce pages**, and drag one of the following pages onto the detail page layout. We recommend giving it its own section for clarity.
    - Work rules: Vf001GroupOnWorkRules
    - Service objectives: Vf002GroupOnObjectives
3. Save your changes.

You can apply a work rule or service objective to a subset of service territory members or service appointments. Select the limiting Boolean field on the work rule or service objective detail page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Relevance groups can use primary service territory memberships and relocation service territory memberships. Secondary service territory memberships aren't supported.

![Relevance Groups Visualforce page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_rel_groups.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_example.png)

Example Create several instances of the same work rule type, for example, the Service Resource Availability work rule, with different limits for Travel from Home (minutes). Then, use Relevance Groups to apply these rules to different sets of resources, such as part-time and full-time employees.

1. Add the appropriate Visualforce page to the Maximum Travel From Home work rule page layout.
2. On the service territory member object, create two checkbox fields:
    - Part-Time
    - Full-Time: A formula field that updates to false when Part-Time is true
3. Create a Maximum Travel From Home work rule that reflects your travel time policy for part-time employees. For Service Territory Member, select **Part-Time**.
4. Create another Maximum Travel From Home work rule that reflects your travel time policy for full-time employees. For Service Territory Member, select **Full-Time**.
5. Add both rules to a scheduling policy. When the policy is applied, part-time and full-time employees are evaluated based on the requirements outlined in the respective work rules.

Relevance groups must be mutually exclusive. If two work rules with relevance groups overlap, the more restrictive rule is used. If Service Resource Availability work rules use relevance groups, any rule overlaps will lead to an error.

For an example use case on how to combine the ASAP objective with Relevance Groups to prioritize scheduling service appointments for high-value customers, see [Use the ASAP Objective With Relevance Groups](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_asap_example.htm&type=5&language=en_US).

## Guidelines for Applying Work Rules

Before you create and use relevance groups to apply work rules to certain groups of appointments or territory members, review some guidelines.

- You can have multiple variations of work rule records of the same work rule record type (except for the Designated Work and Service Appointment Visiting Hours record types) included in your scheduling policy.
- Work rule records, except for the Designated Work and Service Appointment Visiting Hours record types, can point to a set of resources or appointments that they must apply to, via the Relevance Groups feature.
    
    Designated Work and Service Appointment Visiting Hours work rule record types are all-or-nothing rules. These rules are either included or not included, and the scheduling engine interprets Designated Shifts, Designated Time Slots, and Appointment Visiting Hours accordingly.
- Work rules for certain record types can be in a policy multiple times and, if needed, can apply to the same resources or appointments at least once (additive). These record types include:
    - Count Rule (for example, one rule to limit hours, and one rule to limit work items)
    - Extended Match (for example, one rule to limit by postal code, and one rule to limit by product line)
    - Match Boolean
    - Match Fields
    - Match Time
- Resources or appointments mustn’t be covered (relevance group criteria met) by multiple variations of these record types at the same time.
    - Match Skills
    - Match Territory
    - Maximum Travel From Home
    - Required Resources
    - Service Crew Resource Availability
    - Service Resource Availability
    - Working Territories
- Each resource must be covered (relevance group criteria met) by only one Service Resource Availability work rule at the same time.
- Resources mustn’t be covered (relevance group criteria met) by the Match Territory work rule and the Working Territories work rule record type at the same time.

For some work rule types, such as the Service Resource Availability work rule, Match Territory work rule, and Working Territories work rule, service territory members must only meet the relevance group criteria for a single instance of these rules. If a service territory member meets the relevance group criteria for more than one rule of these types, issues can occur. A service resource must belong to a Service Resource Availability work rule if such is defined.

For all other types of work rules, such as the Match Time work rule, Count work rule, and Extended Match work rule, you can have several variations of these rules that apply to the same resources via relevance group criteria. For example, you can create a Count work rule that applies to a set of resources and limits the hours of work they are assigned in a day, and another Count work rule that applies to the same set of resources and limits the number of appointments they are assigned in a day.

These work rules are supported for service appointments or service territory members.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d34204e278">Work Rule</th>
              <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d34204e281">Supported When You’re Not Using Enhanced Scheduling and Optimization</th>
              <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d34204e284">Supported When You’re Using Enhanced Scheduling and Optimization</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Count Rule</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Excluded Resources</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">Service Appointments</td>

            </tr>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Extended Match</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">Relevance Groups isn’t supported</td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Match Boolean</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Match Fields</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Match Skills</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Match Territory</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Match Time</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">Service appointments</td>

            </tr>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Maximum Travel from Home</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Required Resources</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">Service appointments</td>

            </tr>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Service Appointment Visiting Hours</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">Relevance Groups isn’t supported</td>

            </tr>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Service Crew Resources Availability</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">Service territory members</td>

            </tr>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Service Resource Availability</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">Service territory members</td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
                <p style="margin-bottom:0;">(applicable only for
                  the use of overtime)</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Time Slot Designated Work</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">Relevance Groups isn’t supported</td>

            </tr>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Work Capacity</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">Relevance Groups isn’t supported</td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">Relevance Groups isn’t supported</td>

            </tr>
            <tr class="">
              <td data-label="Work Rule" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e278 ">Working Territories</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e281 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e284 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

            </tr>
          </tbody>
        </table>

## Guidelines for Applying Service Objectives

Before you create and use relevance groups to apply service objectives to certain groups of appointments or territory members, review some guidelines.

- You can have multiple service objectives of the same objective record type included in your policy and use Relevance Groups to apply these objectives to different sets of service territory members or service appointments.
- If you have multiple service objectives of these objective types in your policy, make sure service territory members and service appointments don't meet the Relevance Group criteria for multiple objectives of the same type twice.
    - ASAP
    - Minimize Gaps
    - Minimize Overtime
    - Minimize Travel
    - Preferred Resource
    - Same Site
- You can create and apply, via Relevance Groups, multiple objectives of the Resource Priority type to the same service appointments twice, assuming the Resource Priority Field input is configured to point to different fields on the service resource. For example, you can have two objectives of this objective type in your policy, both applying to the same service appointments via Relevance Groups criteria. One objective named Primary Priority can point to a Priority numerical field on the Service Resource record, and another objective Secondary Priority can point to a numerical Tenure field on the Service Resource record.

These service objectives are supported for appointments or service territory members.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d34204e690">Service Objectives</th>
              <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d34204e693">Supported When You’re Not Using Enhanced Scheduling and Optimization</th>
              <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d34204e696">Supported When You’re Using Enhanced Scheduling and Optimization</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Service Objectives" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e690 ">ASAP</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e693 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e696 ">Service appointments</td>

            </tr>
            <tr class="">
              <td data-label="Service Objectives" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e690 ">Group Nearby Appointments</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e693 ">This objective isn’t supported.</td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e696 ">This objective isn’t supported.</td>

            </tr>
            <tr class="">
              <td data-label="Service Objectives" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e690 ">Minimize Gaps</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e693 ">This objective isn’t supported.</td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e696 ">Service territory members</td>

            </tr>
            <tr class="">
              <td data-label="Service Objectives" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e690 ">Minimize Travel</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e693 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e696 ">Service territory members</td>

            </tr>
            <tr class="">
              <td data-label="Service Objectives" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e690 ">Minimize Overtime</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e693 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e696 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Service Objectives" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e690 ">Preferred Resource</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e693 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e696 ">Service appointments</td>

            </tr>
            <tr class="">
              <td data-label="Service Objectives" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e690 ">Resource Priority</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e693 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e696 ">Service appointments</td>

            </tr>
            <tr class="">
              <td data-label="Service Objectives" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e690 ">Same Site</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e693 ">This objective isn’t supported.</td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e696 ">Relevance Groups isn’t supported.</td>

            </tr>
            <tr class="">
              <td data-label="Service Objectives" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e690 ">Skill Level</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e693 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e696 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Service Objectives" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e690 ">Skill Preference</td>

              <td data-label="Supported When You’re Not Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e693 ">This objective isn’t supported.</td>

              <td data-label="Supported When You’re Using Enhanced Scheduling and Optimization" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34204e696 ">
                <p>Service territory members</p>
                <p style="margin-bottom:0;">Service appointments</p>
              </td>

            </tr>
          </tbody>
        </table>

#### See Also

- [Create and Manage Field Service Work Rules](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules.htm&release=264.0.0&type=5 "Work rules refine the list of candidates for a service appointment by rejecting service resources that violate any rule. Add work rules to any Field Service scheduling policy to guide schedule optimization.")
- [Create and Manage Field Service Objectives](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives.htm&type=5&language=en_US)