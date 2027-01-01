---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dc84eec33f512f01e4910499520bcba257f9c4835859ee5529b34d566fb5ed7
title: Procedure Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_procedure_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_procedure_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c04f1d125caf3333164f52544e39478ecdcf07876d1d0d15c276b4847ae4781
description: A procedure plan selects which pricing procedure runs for a transaction. Instant pricing and configurator pricing both use a procedure plan. One plan can cover standard transactions and Large Transactions if you define a separate pricing procedure for each type.
products:
  - Revenue Cloud
release: "264"
---
# Procedure Plans

A procedure plan selects which pricing procedure runs for a transaction. Instant pricing and configurator pricing both use a procedure plan. One plan can cover standard transactions and Large Transactions if you define a separate pricing procedure for each type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Select a pricing procedure with the plan’s resolution type: default or rule-based. For rule-based resolution, define selection criteria in the procedure plan definition. See [Create Procedure Plans](https://help.salesforce.com/s/articleView?id=ind.pricing_create_procedure_plans.htm&language=en_US).

Standard transactions support all pricing capabilities. Large Transactions don’t support Apex hooks, promotion elements, or scale cache. If a procedure includes an unsupported element, pricing fails. See [Pricing Support for Large Transactions](https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_feature_support_for_large_transactions.htm&language=en_US).

When standard transactions and Large Transactions need different pricing, add rule-based criteria that use the IsLargeDeal field on the quote or order. Update existing procedure plans to include that field. If you don’t add rule-based criteria, existing pricing behavior continues. See [Create a Custom Procedure Plan Definition](https://help.salesforce.com/s/articleView?id=ind.pricing_create_a_custom_procedure_plan_definition.htm&language=en_US).