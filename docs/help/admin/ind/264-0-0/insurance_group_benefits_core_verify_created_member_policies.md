---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5342db2b5c1f68fdf4a14a0e11dffedfb0c6f1dba130a365580e2a2bf4401144
title: Verify Created Member Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_verify_created_member_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_verify_created_member_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 529e5b894695836c48145a2084be055c15654b3a80034ed8dcfd552ec057a7d5
description: Confirm that the policy dates, transactions, plans, coverages, costs, and member information match the final configuration in the enrollment census.
products:
  - Insurance
release: "264"
---
# Verify Created Member Policies

Confirm that the policy dates, transactions, plans, coverages, costs, and member information match the final configuration in the enrollment census.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

- Enrollment is complete.
- The member policies are available.

1. Open **Insurance Policies**.
2. Find the policy for the member you want to verify.
3. Review the **Effective From** and **Effective To** dates.
4. Review the premium breakdown.
5. Open the policy transactions.
6. Verify the issuance transaction.
7. Review the policy coverages.
8. Verify the participants and dependents.
9. Review the surcharge records.
10. Review the member attributes.
11. Verify the related Group Census Member and Contact records.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

For Globex Inc., Anita's Dental Platinum policy contains five coverages, including Extended Care and Implants. The policy reflects the member-specific configuration established during quoting and the additional coverage added during enrollment.

For information about aggregating issuance transactions at the contract level, see [Understand Contract Transactions](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_transactions_overview.htm&release=264.0.0&type=5 "A contract transaction summarizes the financial activity of policy transactions under a group insurance contract.").