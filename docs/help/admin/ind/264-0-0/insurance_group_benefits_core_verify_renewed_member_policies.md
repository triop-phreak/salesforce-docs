---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66a70a1930c95a491977e0c18159c3274e3e76a848ec68ec14ea1418a039d6ee
title: Verify Renewed Member Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_verify_renewed_member_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_verify_renewed_member_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13d13df5acbdccf2d64adba9a4128ad810bfc083692586f57afbe754107f9068
description: Confirm that the policies created for the renewed contract term match the renewal census.
products:
  - Insurance
release: "264"
---
# Verify Renewed Member Policies

Confirm that the policies created for the renewed contract term match the renewal census.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

After renewal completes, review the policies to confirm that the policy dates, plans, coverages, dependents, and previous-policy relationships match the renewal census.

1. Open the renewed contract.
2. Open Insurance Policies.
3. Review the member policies created for the term.
4. Verify the contract-term dates.
5. Verify the selected plans and coverages.
6. Verify dependents included in the renewal census.
7. For a plan that continues from the previous term, verify the link to the corresponding previous policy.
8. For a plan selected for the first time, verify that the policy has no previous-policy link.

A renewal creates a policy for every plan selected on the renewal census. A previous-policy link is retained when a corresponding policy for the same plan exists in the previous term.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example For Globex Inc., verify that Emily’s Medical Diamond policy links to her previous Medical Diamond policy. Verify that her Dental Gold policy has no previous-policy link because she selected that plan for the first time.

For information about aggregating renewal transactions at the contract level, see [Understand Contract Transactions](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_transactions_overview.htm&release=264.0.0&type=5 "A contract transaction summarizes the financial activity of policy transactions under a group insurance contract.").