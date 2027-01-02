---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23abf6c7ef7e74524ad80d3e9eea464cb0437778b4bfcc81f29c50f09eb3b3ba
title: How to Map Retail Store
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/base-data-model-mapping-how-to-map-retail-store.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-how-to-map-retail-store.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a031e6e903416f578437c22d247a1ac357eaaefa00ea5983a1647625968c7b8
products:
  - Consumer Goods
---
# How to Map Retail Store

Each Retail Store in the Base Data Model maps to one Account in the Consumer Goods Cloud Enhanced Platform Data Model. Because the Consumer Goods Cloud Enhanced Platform Data Model uses Internal Organization Units, you also create supporting records for the account.

1. Create an Account record for the Retail Store. The mapping between Account and Retail Store is one to one.
2. Create an Account Internal Organization Unit record for the account.
3. Create an Account Role record for each role that the account plays. Set Role to one of the values listed in the [Account Role](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/base-data-model-mapping-account-role.md) topic.
