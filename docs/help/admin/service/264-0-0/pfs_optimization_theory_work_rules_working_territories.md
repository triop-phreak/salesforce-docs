---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fabfb6859abfca030fa0bc207ec0a79e2a26b04f136bcbdb446f1e158529493b
title: "Work Rule Type: Working Territories"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/pfs_optimization_theory_work_rules_working_territories.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules_working_territories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47b41f8bf5078e6f28dff428fc1f882fbdf89cc92f23f006625a135731ae35b3
description: Working Territories is a Field Service database work rule type that enforces primary and secondary service territory memberships.
products:
  - Field Service
release: "264"
---
# Work Rule Type: Working Territories

Working Territories is a Field Service database work rule type that enforces primary and secondary service territory memberships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

![Package icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_package.png) _This is a Field Service managed package feature._

Service resources can have only one primary service territory at a time, but multiple secondary territories. Optimization requests that include a service resource's secondary territory memberships must also include the corresponding primary territory membership. Secondary territory memberships must be identical to, or contained within, the primary territory membership for a particular time and resource. If the secondary territory memberships aren't fully covered by a primary territory membership, availability applies only to the overlapping period. When using Enhanced Scheduling and Optimization, the secondary service territory doesn't need to be contained within the primary service territory. Scheduling and optimization is supported only for service territories with at least one primary service territory member. By default, the Working Territories rule considers only secondary territories. If you want the optimizer to consider the primary territory as well, select **Working Location Enable Primary** on the work rule.

A scheduling policy can’t include both a Working Territories work rule and a Match Territory work rule for the same dataset. To choose between them, consider the number of service resources and service territories in your field service operation, and how often service resources are called to work in different territories.

If service resources frequently move between service territories, use a Working Territories work rule. Use relevance groups to differentiate between service resources if some resources move less than others. Before you create and use relevance groups to apply work rules to certain groups of appointments or territory members, review the [relevance groups guidelines](https://help.salesforce.com/s/articleView?id=service.pfs_relevance_groups.htm&type=5&language=en_US).

Create work rules from the Work Rules tab. To view or add work rule fields open the **Object Manager** in Setup and select the **Work Rule** custom object. Add work rules to a scheduling policy from the **Customize Scheduling Policies** page in Guided Setup or from the Scheduling Policy Work Rules related list on a scheduling policy.

#### See Also

- [Create Service Resources for Field Service](https://help.salesforce.com/s/articleView?id=service.fs_create_resources.htm&release=264.0.0&type=5 "Service resources are individual users or groups of users—known as service crews—who can perform field service work. Create service resources so you can assign service appointments to them.")
- [Create and Manage Field Service Work Rules](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_theory_work_rules.htm&release=264.0.0&type=5 "Work rules refine the list of candidates for a service appointment by rejecting service resources that violate any rule. Add work rules to any Field Service scheduling policy to guide schedule optimization.")