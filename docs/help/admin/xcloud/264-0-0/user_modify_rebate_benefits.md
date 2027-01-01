---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6135c27074a0f53b52646905df2d50a28d58c3d0993723c5c70fb40156c431af
title: Modify Rebate Types in the Context of a Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/user_modify_rebate_benefits.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.user_modify_rebate_benefits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47bbabf8b8904722e62ab2dd951c5a60e10bb5b0c762b569f60c6088de385f0e
description: Use the related list or the Program Rebate Types tab to fine-tune incentives during negotiations.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Modify Rebate Types in the Context of a Record

Use the related list or the Program Rebate Types tab to fine-tune incentives during negotiations.

1. From the **Program Rebate Types** related list on the record, select a rebate type to view its benefit tiers.
2. To adjust the deal, click **New** in the Benefits section to add a custom tier, or click **Define Eligibility** to modify specific criteria.
3. To remove an incentive that is no longer relevant to the deal, click **Remove Program Rebate Type**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)

Note Removing a rebate type from a record only breaks the association for that specific transaction; it does not delete the rebate type from the master program.

#### See Also

- [Eligible and Applied Rebate Types on a Transactional Object](https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_eligible_and_applied_rebate_types.htm&release=264.0.0&type=5 "Account managers can view rebate types that are eligible for or applied to a target record, such as a Sales Agreement, Contract, or Quote, directly within the sales process. The Program Rebate Types panel provides real-time visibility into incentives, helping users drive larger deals by understanding potential and confirmed payouts.")
- [Add Benefits and Benefit Mappings for a Rebate Type](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_add_benefits_and_benefit_mappings.htm&release=264.0.0&type=5 "Create benefits for a rebate type to define the thresholds of an incentive and how payouts are scaled for varying quantities and amounts. Add benefit tiers with a range of sales targets and applicable benefit values. Introduce granularity to the incentive structure by adding benefit-mapping criteria. With additional criteria, you can differentiate benefits by account territory, product category, ship-from location, and more.")
- [Define Eligibility for a Rebate Type](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_program_rebate_type_eligibility.htm&release=264.0.0&type=5 "Filter transaction journal records applicable for a rebate type by defining eligibility rules. Based on the eligibility criteria, a member’s transaction records are considered or discarded for payout calculations.")