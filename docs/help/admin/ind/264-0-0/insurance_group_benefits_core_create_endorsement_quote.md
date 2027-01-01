---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f1b854606036921e62509a0d22ddf31f1b9e3509fe61d3d5d04853c022121d8
title: Create an Endorsement Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_create_endorsement_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_endorsement_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3b77cf72d3e0e2f926d31344c14fed7c87b4587654a4a9bea46d4685288e7fb
description: Capture the proposed contract changes and review their pricing before the endorsed contract version is created.
products:
  - Insurance
release: "264"
---
# Create an Endorsement Quote

Capture the proposed contract changes and review their pricing before the endorsed contract version is created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Before you start:

- The group’s current contract exists.
- The contract changes are identified.
- The affected products, plans, coverages, eligibility, or membership are known.

An endorsement quote captures the proposed changes to the group’s current contract before those changes are applied to member policies. Review the affected products, plans, coverages, pricing, and member or group configuration before you finalize the proposed changes.

The quote page provides Create Endorsement Contract as the action used to start the contract endorsement process.

1. Open the group’s current contract.
2. Create an endorsement quote.
3. Finalize the endorsement quote configuration.
4. Create an endorsement contract.
5. Configure the proposed contract changes.
6. Review the affected products, plans, and coverages.
7. Review the proposed pricing.
8. Review the member or group configuration associated with the change.
9. Create a census of type Contract MTA.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example For a contract that currently includes Dental Basic, an endorsement can add Medical Basic and update the coverage configuration for the affected group.

#### See Also

- [Prepare a Contract MTA Census](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_prepare_contract_mta_census.htm&release=264.0.0&type=5 "Define the members and plan selections that the endorsed contract applies to.")
- [Review Contract Cost Impact](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_contract_cost_impact.htm&release=264.0.0&type=5 "Compare previous and updated costs, with details by product, plan, coverage, member, premium, tax, and fee, before applying a contract endorsement.")