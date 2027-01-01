---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd1c1287b1f23b683f8c18d9dfdc34d905077fad99bf1926c25eae693090e7bc
title: Product Catalog Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_upgrade_product_catalog_management_KI.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_upgrade_product_catalog_management_KI.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 314ac05853e2bc565358ae445ec10e3919122b521e2a69071ca0bd23219a061c
description: If you set up Product Catalog Management in Winter '27, understand this limitation and workaround, where applicable, to ensure a successful implementation.
products:
  - Revenue Cloud
release: "264"
---
# Product Catalog Management

If you set up Product Catalog Management in Winter '27, understand this limitation and workaround, where applicable, to ensure a successful implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Work Around the V1 API Filter Limitation](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_work_around_the_v1_api_filtering_limitation.htm&release=264.0.0&type=5)**  
    If you are using indexed data for product listing and search in Product Catalog Management along with the unified catalog, a known issue affects the UsedFor field in the unified catalog. Specific filter conditions fail to run because the Product Discovery V1 APIs don't recognize empty string values (for example, UsedFor eq ‘ ‘).