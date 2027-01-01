---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c588d12a1fcd0a82ac99c247e22e4b63f132b67d4c3ffee54e2d8607e8a869a5
title: Create Product Record Types for Insurance Coexistence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_create_product_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_product_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0742a6322cbb0f97e57941e6be2f3cb63b08da9dbcd79f89f9b41250a6cb57ea
description: Create unique record types for the Product object to use in Digital Insurance workflows. The unique record types ensure Digital Insurance products are excluded from Insurance managed package UI components and workflows that filter by record type. You can also use the record types to customize the record pages for users.
products:
  - Insurance
release: "264"
---
# Create Product Record Types for Insurance Coexistence

Create unique record types for the Product object to use in Digital Insurance workflows. The unique record types ensure Digital Insurance products are excluded from Insurance managed package UI components and workflows that filter by record type. You can also use the record types to customize the record pages for users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance and the Insurance Industries and Insurance Industries Extension managed packages.</td></tr></tbody></table>

The Insurance managed package creates these record types for the Product object:

- Product
- Insured Item Spec
- Insured Party Spec
- Coverage Spec
- Claim Product
- Claim Property Spec
- Claim Injury Spec

For Digital Insurance, create unique record types for the Product object that differ from the record types that the managed package creates and any record types that you created for custom workflows. See [Create Product Record Types and Product Specifications](https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_create_product_specifications.htm&type=5&language=en_US).