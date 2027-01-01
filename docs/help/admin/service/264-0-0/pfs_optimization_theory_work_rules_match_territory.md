---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 778d9446968a40069773b00700e8917181076479af94a5056da7fb2daaaf17f4
title: "Work Rule Type: Match Territory"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_theory_work_rules_match_territory.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_match_territory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53f1342ec70e8e25e77cee97d2e66ed1fc3f44ee522405e80011c3dbba4f13e0
description: Match Territory is a database work rule type that ensures service appointments are assigned only to Field Service resources who are primary or relocation members of the appointment's service territory.
products:
  - Field Service
release: "264"
---
# Work Rule Type: Match Territory

Match Territory is a database work rule type that ensures service appointments are assigned only to Field Service resources who are primary or relocation members of the appointment's service territory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

This rule compares the Service Territory field value on service appointments with the Service Territory field value on service territory member records. When using Enhanced Scheduling and Optimization, if the service appointment territory field is empty, all service resources from all territories are considered valid candidates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note

- While this rule restricts service resources eligible for a service appointment based on service territory, service territories in Field Service influence much more. Service territories control Classic Dispatch Console views, the grouping of service resources, optimization, sharing, and dispatch processes. Service territories must align with time zones. Therefore, make sure that service territories are created to support these other areas of the product first. If you must restrict resource assignments based on specific criteria, consider also using other work rules such as Match Skill or Extended Match.
- A scheduling policy can’t include both a Working Territories work rule and a Match Territory work rule.

Create work rules from the Work Rules tab. To view or add work rule fields open the **Object Manager** in Setup and select the **Work Rule** custom object. Add work rules to a scheduling policy from the **Customize Scheduling Policies** page in Guided Setup or from the Scheduling Policy Work Rules related list on a scheduling policy.

#### See Also

- [Create Service Resources for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_resources.htm&release=264.0.0&type=5 "Service resources are individual users or groups of users—known as service crews—who can perform field service work. Create service resources so you can assign service appointments to them.")
- [Create and Manage Field Service Work Rules](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules.htm&release=264.0.0&type=5 "Work rules refine the list of candidates for a service appointment by rejecting service resources that violate any rule. Add work rules to any Field Service scheduling policy to guide schedule optimization.")