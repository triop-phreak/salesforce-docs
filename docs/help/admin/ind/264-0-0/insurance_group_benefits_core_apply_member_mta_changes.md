---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a79e04717bec8d7aa44428cf973b8766cbee850355697411cf489b58c6e44410
title: Apply Changes to Active Member Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_apply_member_mta_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_apply_member_mta_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b63d9a5865aa8de6249a7499e3aa944c15a447ba44fae5103a1063300595f405
description: Update the policies of the members on a rated MTA census with the reviewed changes.
products:
  - Insurance
release: "264"
---
# Apply Changes to Active Member Policies

Update the policies of the members on a rated MTA census with the reviewed changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- The MTA census is complete.
- Rating is complete.
- Cost impact is reviewed for all affected members.

After you review the cost impact, apply the MTA to the affected member policies. The operation updates only the members included in the MTA census.

1. Open the MTA census.
2. Select **Adjust Policies**.
3. Wait for the asynchronous policy adjustment process to complete.
4. Review the completion notification.

Review the affected policies to verify the policy versions, effective dates, participants, plans, coverages, and related transactions.

For an endorsed member, the original policy remains available for the period before the event effective date, and the endorsed version starts on the event effective date. The policy shows the applicable endorsement transaction and updated participant, surcharge, and attribute records.

For a terminated member, verify the cancellation effective date and the cancellation transaction. The transaction shows the applicable prorated premium, tax, and fee amounts as negative values for the refunded amount.

For the Globex example, Anita Sharma’s original Dental Platinum policy runs from January 1 through March 14, 2027, and the endorsed version starts March 15, 2027 with Anita and Suraj Sharma as participants. Michael Peterson’s policy is canceled effective April 1, 2027, and the cancellation transaction reflects the applicable prorated refund.

For information about aggregating endorsement and cancellation transactions at the contract level, see [Understand Contract Transactions](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_transactions_overview.htm&release=264.0.0&type=5 "A contract transaction summarizes the financial activity of policy transactions under a group insurance contract.").