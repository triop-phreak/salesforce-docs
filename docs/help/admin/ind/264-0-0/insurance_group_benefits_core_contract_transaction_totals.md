---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dabe7e7da1afad1f50cd9406faa861bba8ba96c8bd938aec5b013cf14cae140
title: How Contract Transaction Totals Are Calculated
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_contract_transaction_totals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_contract_transaction_totals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b95766117602b56edeeb1db52108e09df5816d33fa999c4b20855cb0808e9b85
description: The contract transaction total comes from root-level amounts, and coverage-level and charge-level details break those amounts down without adding to them.
products:
  - Insurance
release: "264"
---
# How Contract Transaction Totals Are Calculated

The contract transaction total comes from root-level amounts, and coverage-level and charge-level details break those amounts down without adding to them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

The contract transaction total is calculated from the root-level amounts. Coverage-level and charge-level details provide additional breakdowns of those amounts and aren’t added to the total again.

For example, consider a contract with two group classes and a medical plan that has a root plan and one child coverage.

- At the plan level, the details show the medical plan for each group class.
- At the coverage level, the details also show the child coverage.
- At the charge level, the coverage details are further broken down into premium, tax, and fee amounts.

The additional coverage-level and charge-level details don’t change the contract transaction total.