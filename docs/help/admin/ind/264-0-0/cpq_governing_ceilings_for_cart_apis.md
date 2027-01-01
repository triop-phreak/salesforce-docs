---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3161d2a60017877a73c6177f3b45fc0aa052b187ecceefe885dd09f1b319c7f5
title: Governing Ceilings for Cart APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cpq_governing_ceilings_for_cart_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cpq_governing_ceilings_for_cart_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16abad171e257c56aa17489835e9e73b25d878c96f40c1b2f67e40a04580ad77
description: Heap is never the only binding constraint. Five ceilings govern CPQ Cart API performance.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Governing Ceilings for Cart APIs

Heap is never the only binding constraint. Five ceilings govern CPQ Cart API performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Ceiling</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">15 MB VF Remoting wire-size limit</td><td class="slds-cell-wrap" style="vertical-align:top;">Customer-facing browser cart (the real ceiling that binds first).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">10,000,000-character Apex String limit</td><td class="slds-cell-wrap" style="vertical-align:top;">Affects getCartsItems, priceCart, and putCartsItems independently of the heap.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">CPU-bound checkout / AssetToOrder</td><td class="slds-cell-wrap" style="vertical-align:top;">Standard checkout and ordering actions must finish within 10 seconds. This restricts a single transaction to processing a maximum of about 1,050–1,130 items at one time.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">100 KB single-value size limit</td><td class="slds-cell-wrap" style="vertical-align:top;">Classic Cart only (Standard Cart is unaffected).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">10,000-row DML rule-compile limit</td><td class="slds-cell-wrap" style="vertical-align:top;">Governs active rule count (2,250 rules pass / 2,700 rules fail).</td></tr></tbody></table>

Key takeaway: CPU and the 100 KB Platform Cache limit are the key factors for Classic API scaling.

## Cache Miss Considerations

**What is a CPQ Cache Miss?** An Industries CPQ cache miss is a state in which the data requested for processing a CPQ API request is not found in the API Response Cache. (If it were found, then it would be a cache hit.)

Cache misses lead to higher response times because the CPQ API must execute the CPQ engine to calculate the response, then it generates the response and stores it in the cache

Frequency of Basket Cache Misses The frequency of cache misses is determined by the basket shape. Several factors contribute to the basket shape, including those listed here:

- Number of Dimensions (which is determined by the eligibility rules)
- Number of configurable attributes
- Number of promotions applied per product
- Number of product line item combinations

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note An increase in Basket shape permutations will result in an increase of cache misses. If this occurs, then we suggest that you leverage the CPQ Non-Cacheable APIs.

**Duration of a Basket Cache Miss** There are several governing factors that affect the duration of a cache miss based on the data shape and the factors listed above.

**Cache Warm-Up** Salesforce provides automated warm-up cache responses for anonymous browsing calls (GetOffers and GetOfferDetails). Several factors contribute to the performance of cache warm-up jobs, including those listed here:

- The number of eligibility rules
- The depth of the hierarchy of products
- The number of offers in a sales catalog

**Locking of the Quote Object by Industries CPQ** When Industries CPQ inserts or updates a quote or quote line item, it locks related fields, such as Product2 and Price Book Entry. To make sure that concurrent operations don't delete these records, Industries CPQ locks these fields even if it isn't updating associated records. This can cause issues when your users perform concurrent transactions.

To resolve this, contact Salesforce support to enable the DeferredLockingEnabled permission