---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 185d5cc1cf69ccc7a878a3db38d583e53b06ce6fde2ff483b79355db5a755c3f
title: "Work Rule Type: TimeSlot Designated Work"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_theory_work_rules_designated_work.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_designated_work.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e1ff78f3a95159c5b1c29575ac2ef9bba46d7ef01df8e48c540a02bdc9d5158
description: The Field Service TimeSlot Designated Work Apex work rule type ensures that if a time slot or shift is reserved for a specific type of work, only appointments of that type are scheduled during that time period.
products:
  - Field Service
release: "264"
---
# Work Rule Type: TimeSlot Designated Work

The Field Service TimeSlot Designated Work Apex work rule type ensures that if a time slot or shift is reserved for a specific type of work, only appointments of that type are scheduled during that time period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

When this rule is configured in a scheduling policy, if a slot or shift has defined criteria, service appointments that don't meet the criteria of the designation aren’t scheduled during that slot or shift.

You can reserve time slots and define shifts for specific types of appointments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Defining designated work on operating hours that represent your customer’s visiting hours isn’t supported. See [Work Rule Type: Service Appointment Visiting Hours](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_visiting_hours.htm&language=en_US).

Create work rules from the Work Rules tab. To view or add work rule fields open the **Object Manager** in Setup and select the **Work Rule** custom object. Add work rules to a scheduling policy from the **Customize Scheduling Policies** page in Guided Setup or from the Scheduling Policy Work Rules related list on a scheduling policy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note This rule can be applied only if the scheduling policy includes either the Working Territories work rule or the Match Territory work rule.

This rule applies to all resources and service appointments, regardless of the rule’s relevance group.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If a service appointment doesn’t have a service territory defined, for that service appointment to be assigned to a service resource, the service appointment must meet the criteria defined in the time slot or shift in each of the service resource's assigned service territories.

#### See Also

- [Reserve Time Slots for Designated Types of Work](https://help.salesforce.com/s/articleView?id=service.pfs_designated_work.htm&release=264.0.0&type=5 "Create specific time slots in Field Service dedicated to service appointments that meet your criteria.")
- [Create Filters to Match Field Service Appointments and Shifts](https://help.salesforce.com/s/articleView?id=service.fs_rfc_create.htm&type=5&language=en_US)
- [Create and Manage Field Service Work Rules](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules.htm&release=264.0.0&type=5 "Work rules refine the list of candidates for a service appointment by rejecting service resources that violate any rule. Add work rules to any Field Service scheduling policy to guide schedule optimization.")