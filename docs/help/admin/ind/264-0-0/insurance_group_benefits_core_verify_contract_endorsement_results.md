---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec09bde01f9b30f6cdbd779b0547cd167f90c00c3cd9e2dea35b1f044a00fd98
title: Verify Contract Endorsement Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_verify_contract_endorsement_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_verify_contract_endorsement_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34940b1267c52795d716f084e542e2edcb659fdef042769a150fb0136fc5c969
description: Confirm that the new, endorsed, and canceled policies match the member plan selections in the Contract MTA census.
products:
  - Insurance
release: "264"
---
# Verify Contract Endorsement Results

Confirm that the new, endorsed, and canceled policies match the member plan selections in the Contract MTA census.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

After the contract adjustment completes, review the affected policies to confirm that the resulting policy operations match the member plan selections in the Contract MTA census.

1. Open the endorsed contract.
2. Review the contract group plans.
3. Open the affected member policies.
4. Verify newly created policies for added plans.
5. Verify endorsed policy versions for continued plans.
6. Verify the link between each endorsed version and its previous policy.
7. Verify canceled policies for plans no longer selected.
8. Review cancellation effective dates.
9. Review cancellation transactions and refund amounts.
10. Verify dependents on newly created policies.

Canceled policies use the endorsed contract’s start date as the cancellation effective date and include a cancellation transaction with the applicable refund amount. Endorsed policy versions link to their earlier versions.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example For the example where Sarah continues Dental Basic and selects the newly added Medical Basic plan, verify that Sarah has a new Medical Basic policy and an endorsed Dental Basic policy version linked to the earlier Dental Basic policy. For James, verify that the Medical Basic policy is created and the earlier Dental Basic policy is canceled.

For information about reviewing contract-level financial transactions, see [Understand Contract Transactions](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_transactions_overview.htm&release=264.0.0&type=5 "A contract transaction summarizes the financial activity of policy transactions under a group insurance contract.").