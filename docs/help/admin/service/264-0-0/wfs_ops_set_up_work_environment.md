---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0759ab5ffdeadbb69e81a46faacc3fdc26c6d613034f10656862bd4436c1a02f
title: Customize Your Work Environment in the Operations Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/wfs_ops_set_up_work_environment.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.wfs_ops_set_up_work_environment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1acd1c61d21438526e9654a762042cccba85a7dfb6d8540d6203812c7dbccba2
description: Select a scheduling policy and customize the Gantt and appointment list to control which resources, territories, and appointments you work with in the Operations Console.
products:
  - Public Sector
  - Service Cloud
release: "264"
---
# Customize Your Work Environment in the Operations Console

Select a scheduling policy and customize the Gantt and appointment list to control which resources, territories, and appointments you work with in the Operations Console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

The Operations Console saves the options, settings, and preferences that you selected last time and restores them when you reopen the tab.

Use the Operations Console to customize your work environment in these ways:

- [Select a scheduling policy](https://help.salesforce.com/s/articleView?id=service.wfs_ops_set_up_work_environment.htm&release=264.0.0&type=5 "A scheduling policy is the set of preferences that Workforce Scheduling follows when scheduling appointments.") to use for scheduling appointments.
- [Customize the Gantt](https://help.salesforce.com/s/articleView?id=service.wfs_ops_customize_gantt.htm&release=264.0.0&type=5 "Choose the hours, territories, shifts, and filters that control which service resources and appointments the Gantt shows.") to control the hours, week numbers, weekends, territories, shifts, and filters that it shows.
- [Customize the appointment list](https://help.salesforce.com/s/articleView?id=service.wfs_ops_customize_appointment_list.htm&release=264.0.0&type=5 "Find the appointments, visits, and interactions that you need to schedule or reschedule by customizing, filtering, and searching the appointment list.") to match it to the Gantt and to filter, search, and select a list view.

## Select a Scheduling Policy

A scheduling policy is the set of preferences that Workforce Scheduling follows when scheduling appointments.

A scheduling policy decides two things:

- Which service resources can do the appointment. The policy rules out resources that don't fit the appointment. For example, it rules out resources that don't have the required skill, that work in a different territory, or that are busy, on a break, or absent at that time.
- Which of those resources is the best choice. The policy ranks the remaining options by what matters most to your business, such as the shortest travel time, the earliest available time, or the least overtime.

The policy that you select is the default policy that Workforce Scheduling applies when you schedule, reschedule, or optimize. Workforce Scheduling also checks the appointments on the Gantt against the policy. The rule violation icon appears on any service appointment, visit, or interaction that breaks a rule in the policy.

Your admin sets up the policies that you can choose from. If you're not sure which policy to use, ask your admin.

In the Operations Console header, click the scheduling policy menu, and then select a scheduling policy.

![The Operations Console header with the scheduling policy menu, which shows the name of the selected policy, between the Optimize and Create buttons](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-workforce_scheduling-264-0-0-production-enus/3b1ed304-bcbb-461f-8cc7-4098b563623a/workforce_scheduling/images/wfs_scheduling_policy_menu.png)