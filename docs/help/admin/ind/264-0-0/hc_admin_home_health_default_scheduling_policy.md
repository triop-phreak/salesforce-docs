---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5039029fe0f55267c56fc661e53edc1504b8c9052182aa7180924c85ab0fb251
title: Home Health Default Scheduling Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_default_scheduling_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_default_scheduling_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 527aa28254e116dbfeab5027a12b05c4840f15b73160a1507286bcf7c5f7571a
description: Scheduling policies determine how the Field Service engine matches patients with care resources in the field for their visits. Home Health offers a default scheduling policy that you can use to accelerate your implementation.
products:
  - Health
release: "264"
---
# Home Health Default Scheduling Policy

Scheduling policies determine how the Field Service engine matches patients with care resources in the field for their visits. Home Health offers a default scheduling policy that you can use to accelerate your implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

The Home Health default scheduling policy is intended for you to use as a template to get your implementation started. If the default policy doesn’t meet the scheduling needs of your organization, create your own scheduling policy with the appropriate rules and objectives.

Generate the default scheduling policy by clicking **Enable Default Scheduling Policy** and then **Enable** on the Home Health Settings page in Setup. You can then use the App Launcher to open Scheduling Policies and view the policy.

You can view the policy's work rules and service objectives from the record's Related tab. Work rules refine the list of candidates for a service appointment by rejecting service resources that violate any rule. Service objectives indicate your scheduling goals.

The default scheduling policy uses these work rules to filter the list of appropriate care resources for visit assignment:

- Active Resources
- Due Date
- Earliest Start Permitted
- Excluded Resources
- Match Skills
- Match Territory
- Required Service Resource
- Resource Availability
- Scheduled End
- Scheduled Start
- Service Appointment Visiting Hours
- Service Crew Resource Availability

In addition to these work rules, the Home Health default scheduling policy uses certain service objectives and their specified weight to determine how to rank the available options for each assignment. Here’s the set of service objectives that we use and their corresponding weight.

 
| Service Objective Name | Weight |
| --- | --- |
| ASAP | 1 |
| Preferred Service Resource | 10 |
| Resource Priority | 1 |
| Skill Level | 1 |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Create service objectives of the Skill Preference record type for each skill type defined in your org. Then, add the service objectives to the Home Health Default Scheduling Policy and specify the weight per your business requirements. The policy considers this information along with the default objectives to assign the most suitable care resource to a home visit per the patient’s skill preference.

#### See Also

- [_Field Service_: Create and Manage Field Service Scheduling Policies](https://help.salesforce.com/s/articleView?id=service.pfs_scheduling.htm&type=5&language=en_US)
- [_Field Service_: Create and Manage Field Service Work Rules](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules.htm&type=5&language=en_US)
- [_Field Service_: Create and Manage Field Service Objectives](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_service_objectives.htm&type=5&language=en_US)
- [_Home Health_: Set Up Service Objectives for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_service_objective.htm&type=5&language=en_US)
- [_Home Health_: Add Service Objectives to Home Health Scheduling Policy](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_service_objective_scheduling_policy.htm&type=5&language=en_US)