---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ebb1ef9329e742e0e3fbbf4af70113940cfe98609f7e3fc263a03a373baed27
title: Understanding the EPC-to-PCM Transformation Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_understanding_the_epc_to_pcm_transformation_layer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_understanding_the_epc_to_pcm_transformation_layer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 100b36889c09fc6c5bdcfe525217ee30a15863b4db97c8b3dd4b0679a18ca2c1
description: The system implements a transformation layer to ensure compatibility between EPC and DRO. This layer translates product data from the EPC model into a canonical PCM format consumable by DRO. This implementation makes DRO catalog-agnostic, removing any ‌modification of existing commercial or technical catalog data.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Understanding the EPC-to-PCM Transformation Layer

The system implements a transformation layer to ensure compatibility between EPC and DRO. This layer translates product data from the EPC model into a canonical PCM format consumable by DRO. This implementation makes DRO catalog-agnostic, removing any ‌modification of existing commercial or technical catalog data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

As a key benefit, avoid complex commercial catalog migration because the system internally translates EPC data into the PCM format that DRO understands.

For information on PCM, see [Build Your Product Catalog](https://help.salesforce.com/s/articleView?id=ind.product_catalog_introduction.htm&language=en_US). For details on DRO setup, see [Get Started With DRO](https://help.salesforce.com/s/articleView?id=ind.dro_get_started_with_dynamic_revenue_orchestrator.htm&language=en_US).

## API and System Integration

The CME and DRO Interoperability feature is compatible with both Classic and Standard Cart APIs.