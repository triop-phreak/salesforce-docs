---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7deba1e0c9f7971c1c8dbdbbcf518cb72165c6c257ed2f31e4330612dbd0e3e5
title: Context Definition Understanding and Enablement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_verification_context_definition_enablement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_verification_context_definition_enablement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 415f2b60c75f27b3b7ad794a96ff762e1a5e896d8ec801a49a0739161dfcb378
description: Pharmacy Benefits Verification uses Einstein’s generative AI to generate a benefits summary and a call script summary. These summaries are generated through an auto-launched flow, which uses context service to fetch the data. Before context service fetches the data, you must turn on context definition.
products:
  - Life Sciences
release: "264"
---
# Context Definition Understanding and Enablement

Pharmacy Benefits Verification uses Einstein’s generative AI to generate a benefits summary and a call script summary. These summaries are generated through an auto-launched flow, which uses context service to fetch the data. Before context service fetches the data, you must turn on context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud, and Einstein GPT Platform and Einstein GPT Prompt Builder Add-On licenses</td></tr></tbody></table>

Pharmacy Benefits Verification comes with two predefined context definitions, `PharmacyBenefitsSummary` and `CallScriptForPharmacyBenefits` that enable the efficient retrieval and consumption of data in generating pharmacy benefits and call script summary.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important You can’t edit or remove PharmacyBenefitsSummary and CallScriptForPharmacyBenefits context definitions. To make any changes, create a copy of these context definitions by clicking **Save as**.

## PharmacyBenefitsSummary

The PharmacyBenefitsSummary context definition hydrates data for benefits summary generation. The nodes and attributes in this structure are mapped to the Care Benefit Verify Request, Coverage Benefit, Coverage Benefit Item, and Coverage Benefit Item Limit objects.

## CallScriptForPharmacyBenefits

The CallScriptForPharmacyBenefits context definition hydrates data for call script summary generation. The nodes and attributes in this structure are mapped to the Care Benefit Verify Request, Coverage Benefit, Coverage Benefit Item, and Coverage Benefit Item Limit objects.

## Turn On Context Service

To turn on context services, see [Turn On Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help_: Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US)