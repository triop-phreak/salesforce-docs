---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5f42c68d49d3a82dffd5e9bd3e1b173ffa665b925521cbcd065794774c88c48
title: Cache Regenerate Scope
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-cache-regenerate-scope.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-cache-regenerate-scope.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc15c280dd54526455c40bf4b4170f4f995e888f9a8f72018859ba1db583a37d
products:
  - Industry Solutions
---
# Cache Regenerate Scope

The cache management triggers track the changes to the list of sObjects. Cache regeneration batches operate on those changes, which are populated in the cached API change table. The system tracks the Create, Update, Delete operations performed on those SObjects.

Below are the SObjects for Product Model alteration as a result of a new/updated/deleted:

- Fixed Reference

  - New/updated Top Offer (Products)

  - Child Offer (Products)

  - Child Offer (Promotions)(child product of a promotional product)

  - Price List Entry

  - Price Adjustment

  - Product Context Qualification Rule

  - Promotion Context Qualification Rule

  - Pricing Context Qualification Rule

  - Product Attachments

  - Product Attributes

  - Product Structure

  - Rule assignments

- Floating Reference

  - Pricing Matrix executed by Pricing Plan via Calculation Procedure

  - Product Relationship

  - Product Configuration Procedure

  - Vlocity (Sales) Product Catalog Product Relationship

- Hybrid Reference

  - Price Override

- No versioning

  - New/updated Top Offer (Promotions). However, the promotional items are part of Hybrid Reference.

  - Vlocity (Sales) Product Catalog
