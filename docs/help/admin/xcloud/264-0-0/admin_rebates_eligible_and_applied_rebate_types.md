---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c3be39e53d3ee70d37b7c1ed216cc1f3a1ce98b9cd745ff35e0ebc46b60fdbf
title: Eligible and Applied Rebate Types on a Transactional Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_eligible_and_applied_rebate_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_eligible_and_applied_rebate_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d90fafb4e4b9a31019082ba17bcb410b9fe0eb817ed38bc6dc3807906a332001
description: Account managers can view rebate types that are eligible for or applied to a target record, such as a Sales Agreement, Contract, or Quote, directly within the sales process. The Program Rebate Types panel provides real-time visibility into incentives, helping users drive larger deals by understanding potential and confirmed payouts.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Eligible and Applied Rebate Types on a Transactional Object

Account managers can view rebate types that are eligible for or applied to a target record, such as a Sales Agreement, Contract, or Quote, directly within the sales process. The Program Rebate Types panel provides real-time visibility into incentives, helping users drive larger deals by understanding potential and confirmed payouts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate Management enabled.</td></tr></tbody></table>

## Understanding the Program Rebate Types Panel

The panel calculates projected earnings and tracks progress toward benefit tiers by converting line items into transaction journal equivalents based on defined mappings.

The panel displays the following details:

- **Aggregate Projected Rebate:** The total projected amount for the account for the current year.
- **Rebate Type Projection:** The projected amount for a specific rebate type during the current period (e.g., the current quarter if the mapped date is today).
- **Benefit Progress:** When you hover over the progress bar, the panel shows the measure field value, applied benefit, and the value needed to reach the next tier.
- **Projection Basis:** Clicking the projected amount reveals the calculation logic and data used for that specific rebate type.

## Eligible Rebate Types

The **Eligible** tab shows rebate types that are available for the target record but not yet associated with the account’s active memberships. The engine identifies these by evaluating the line items against the rebate type’s criteria.

Qualification criteria for Eligible Rebate Types:

- **Integratable Status**: The rebate type must have the **Integratable** checkbox selected.
- **Active Status**: The rebate type and its parent program must be **Active**.
- **Eligibility Criteria**: At least one transaction (line item) must qualify for the rebate type’s **Eligibility Criteria**.
- **Product Filter**: At least one transaction must qualify for the rebate type’s **Product Filter**.
- **Exclusion Logic**: The rebate type must not already be part of the account’s active memberships or referenced in the `ProgramRebateTypeReference` object.

## Applied Rebate Types

The **Applied** tab lists rebate types that are currently active for the transaction. This includes incentives from the account’s existing memberships and those manually added via the screen flow.

Qualification criteria for Applied Rebate Types:

- **Active Membership**: The account must be an **Active** member of an **Active** rebate program.
- **Reference Records**: Any rebate types stored in the `ProgramRebateTypeReference` object for the current record are included.
- **Validation**: Similar to eligible types, at least one transaction must satisfy the **Eligibility Criteria** and **Product Filter** defined for the rebate type.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_example.png)

Example

**Sales Agreement with APAC Rebates**

Consider a volume-based rebate type for the APAC territory. When an account manager creates a Sales Agreement for an account in that region, the engine processes the line items as transaction journals and matches the territory field. If the account isn't a member yet, the rebate appears in the Eligible tab; once added via the screen flow, it moves to the Applied tab where the manager can track progress toward volume tiers.

#### See Also

- [ObjectHierarchyRelationship](https://developer.salesforce.com/docs/atlas.en-us.rebates_api_devguide.meta/rebates_api_devguide/rebate_objecthierarchyrelationshipsettings_metadata_api.htm)
- [Define Eligibility for a Rebate Type](https://help.salesforce.com/s/articleView?id=xcloud.user_rebates_program_rebate_type_eligibility.htm&release=264.0.0&type=5 "Filter transaction journal records applicable for a rebate type by defining eligibility rules. Based on the eligibility criteria, a member’s transaction records are considered or discarded for payout calculations.")