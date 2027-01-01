---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 192dec90d1adc6d6b58499613e0c7b1ccc257db1877a4c937f6636e3f79cc25a
title: Add Shift Scheduling Constraints
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_scheduling_constraint_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_scheduling_constraint_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08f29e12ac509dbfa3ced980f49c7626ade3ac7d35740caf5364c0f4f8c113b1
description: Scheduling constraints are records that are defined on the service resource or service territory. They set the limit for how many shifts, in units or hours, can be assigned to a resource over a given time period (for example a day, week, or month). To match service resources to shifts, the work limit-type scheduling rule looks first for a constraint on the service resource. If no constraint is found, the rule looks for a scheduling constraint on the service territory.
products:
  - Field Service
release: "264"
---
# Add Shift Scheduling Constraints

Scheduling constraints are records that are defined on the service resource or service territory. They set  the limit for how many shifts, in units or hours, can be assigned to a resource over a given time period (for example a day, week, or month). To match service resources to shifts, the work limit-type scheduling rule looks first for a constraint on the service resource. If no constraint is found, the rule looks for a scheduling constraint on the service territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Define a scheduling constraint for each service resource, either on the service resource record or on the service territory. If you don’t know what limits to set, it’s OK to set up constraints with empty values.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note You can create up to 50 scheduling constraints.

1. Open **Scheduling Constraints** in the App Launcher.
2. Click **New**.
3. Name your scheduling constraint, then fill out the related details.
4. Save your changes.
5. Open Service Resources or Service Territories from the App Launcher.
6. Open the Service Resource or Service Territory where you want to add a constraint.
7. In the Scheduling Constraints field, add your constraint, and save your changes.

#### See Also

- [Create a Scheduling Objective for Shifts](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_objectives.htm&release=264.0.0&type=5 "Planners and administrators can optimize the shift scheduling process by adding Scheduling Objectives, which apply various business goals to the scheduling process.")
- [Create a Scheduling Rule for Shifts](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_rules_create.htm&release=264.0.0&type=5 "Create rules that define which shifts are to be assigned to which service resources. You can use the default rules, or create your own scheduling rules.")
- [Scheduling Rule Types](https://help.salesforce.com/s/articleView?id=service.fs_scheduling_rule_types.htm&release=264.0.0&type=5 "Scheduling rules help match service resources to shifts. When the scheduling logic looks for service resources to assign to shifts, it checks your rules.")