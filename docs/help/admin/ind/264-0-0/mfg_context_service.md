---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c16b7688441833aeaca3dbc01fdcea1067375558dd6a0e18119ea81265874da
title: Context Service for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_context_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_context_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24e02da8bc81a18c6bf50552acd9449ffc87570bd7d9d17c32d24703e9e6bf29
description: Optimizes how business apps and procedures share and consume data, reducing repeated input and improving process performance.
products:
  - Manufacturing
release: "264"
---
# Context Service for Manufacturing Cloud

Optimizes how business apps and procedures share and consume data, reducing repeated input and improving process performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Use Case

Warranty teams run claim-adjudication processes that retrieve claim data from multiple sources. Without a shared data layer, each tool fetches and maps the same data. Context Service provides canonical data structures, mappings, and context tags. Process automation tools such as Business Rules Engine can use the predefined Claim Details context definition to retrieve claims data consistently.

**Impact:** Give warranty and operations teams a reusable data layer that reduces redundant input and provides consistent data across tools.

## Key Features

Context Service provides the shared data layer that process automation tools draw from:

- Context definitions: Define canonical structures, source mappings, and context tags for a process.
- Product qualification: Retrieve product and catalog data for qualification rules.
- Warranty claim adjudication: Use the predefined Claim Details context definition. See [Context Definition for Warranty Claim Adjudication Processes](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_context_definition.htm&language=en_US&type=5).
- Quote and sales agreement conversion: Use the SalesAgreementQuotesConversion context definition. See [Configure Quote and Sales Agreement Conversion](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_quote_to_sales_agreement_setup.htm&language=en_US&type=5).

To learn how to configure context service, see [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&language=en_US&type=5).