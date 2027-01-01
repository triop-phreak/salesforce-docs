---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76e6e7c9af18dac5626caff9d938b648f5d924352af5d9526387b66f88878be2
title: Considerations for Hierarchical Limit Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_claim_hierarchy_consumption_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_claim_hierarchy_consumption_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 746cac528af50cdb6c016ab79c57bc713cff59b147a63bda98db3ccfd48fd5a6
description: Review these considerations before you configure and use hierarchical limit processing for an insurance root product.
products:
  - Insurance
release: "264"
---
# Considerations for Hierarchical Limit Processing

Review these considerations before you configure and use hierarchical limit processing for an insurance root product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.insurance_claim_perm_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Claims Management features. Review the supported edition and permission sets for Claims Management.">View supported editions.</a></td></tr></tbody></table>

- Hierarchical limit processing affects only currency and count limits. Deductibles, Copay, Coinsurance, and OOPM (Out-of-Pocket Maximum) remain coverage-local and don't roll up for hierarchical limit consumption.
- Hierarchical limit processing affects a single coverage hierarchy from the child coverage to the root. It doesn't affect limits in an unrelated coverage tree in the same policy.
- Consumption of parent and higher-level limits occurs only if their item type is Any or matches the claim item’s category. For example, a claim payment (claim coverage payment detail record) for an injury doesn't affect a parent limit that applies to property damage.
- A cancel or delete action for a claim payment reverses the related Insurance Policy Limit Tracking records, including records for parent and higher-level coverage limits.