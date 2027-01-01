---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5961761535bd8ed26091957d0f0b7747c28f236d3aa0c871f34bbf6a05480a5
title: Skill Preference Service Objective
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_theory_service_objectives_skill_preference.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives_skill_preference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7485161ec4a18734e21c413fd1667eeb033e90b217f6ccc5f56db479f768c6a7
description: Use the Field Service Skill Preference objective to prefer a service resource with a skill that is indicated as a higher priority than others on the work order or work order line item within the same skill type.
products:
  - Field Service
release: "264"
---
# Skill Preference Service Objective

Use the Field Service Skill Preference objective to prefer a service resource with a skill that is indicated as a higher priority than others on the work order or work order line item within the same skill type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

This objective is supported only when you’re using Enhanced Scheduling and Optimization.

With the Match Skills work rule, you can match any skill within a skill type grouping. For example, if you have a set of skills that are related to language, you can set their skill type to Language. A work order or work order line item can have both English and Spanish skills of the type Language, but if you want to select a service resource who has at least one of these skills, you can use the At Least One Skill Matches (OR) setting in the [Match Skills work rule](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_match_skills.htm&type=5&language=en_US).

You use the Skill Preference service objective if a preference exists for one of those skills. For example, if the customer can speak both English and Spanish but prefers to speak in Spanish. If two service resources are available, one with English skills and one with Spanish skills, even though both are eligible candidates, you can set a priority on the Spanish work order or work order line item skill requirement. And, use the Skill Preference service objective to prefer the service resource with Spanish skills.

Make sure the Skill Type Developer Name field is added to the Skill Preference service objective page layout. Also, add the Skill Priority field to the Skill Requirement object.

The Skill Priority values range from 1 to 10, where 1 is the highest preference and 10 is the lowest. If you enter a value that’s less than 1, the skill priority is set to 1. If you enter a value that’s greater than 10, the skill priority is set to 10. If you don’t enter a value, the skill priority is set to 10.

In the Skill Preference service objective, set the Skill Type Developer Name field to the Skill Type of the family of skills specified in the Match Skills work rule set with At Least One Skill Matches (OR). The Skill Preference isn’t relevant to the Match Skills work rules set with All Skills Match (AND), because all skills in that group need to match.

When you create a Skill Requirement on a Work Order or Work Order Line Item, you can set a Skill Priority for each Skill Requirement that has the same Skill Type to indicate which skills are preferred over others for that Work Order or Work Order Line Item.

## When You’re Using Enhanced Scheduling and Optimization

If priorities are set on the Skill Requirement object, skills belonging to the same Skill Type families are evaluated together. The priority value represents the equivalent penalty points for that scheduling option. The penalty points are multiplied by the weight of the Skill Preference objective in the scheduling policy to determine the resulting score of the schedule for that appointment.

When you use Get Candidates, the assessed penalty is normalized on a 0 to 100 scale to show the objective score explanation.

## When You’re Not Using Enhanced Scheduling and Optimization

This service objective isn’t supported.

#### See Also

- [Manage Scheduling Policies](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling.htm&type=5&language=en_US)
- [Fine-Tune the Scheduling Policy](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling_policy_tuning.htm&type=5&language=en_US)
- [Skill Fields for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_skill_fields.htm&type=5&language=en_US)
- [Create Skills for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_skills.htm&type=5&language=en_US)
- [Add Required Skills to Work Orders or Work Types for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_required_skills.htm&type=5&language=en_US)
- [Work Rule Type: Match Skills](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_match_skills.htm&type=5&language=en_US)