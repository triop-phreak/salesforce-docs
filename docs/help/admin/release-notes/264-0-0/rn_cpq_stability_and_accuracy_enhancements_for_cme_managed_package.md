---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47be89384bfe0381c044d9bf8a3a58ee6e96b2003a6ff922be94839127ac8321
title: Stability and Accuracy Enhancements for CME Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cpq_stability_and_accuracy_enhancements_for_cme_managed_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_stability_and_accuracy_enhancements_for_cme_managed_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45599065bcc47da6702807fd0a8600f02e901af1385ad69bfa1a81e9f606caa4
description: We made several updates across cart promotions, basket-to-cart conversion, Template APIs, attribute processing, and delta deployments.
products:
  - Cross Cloud
release: "264"
---
# Stability and Accuracy Enhancements for CME Managed Package

We made several updates across cart promotions, basket-to-cart conversion, Template APIs, attribute processing, and delta deployments.

**Where:** This change applies to Salesforce Classic and Lightning Experience in all editions with the Communications, Media, and Energy & Utilities (CME) managed package.

**Why:** Industries CPQ operations has these enhancements.

- Updated cart logic keeps shared promotions active for remaining offers when one offer is disconnected, preventing unintended deactivation during simultaneous modifications.
- Disconnected promotions are accurately processed and converted to disconnected Order Price Adjustment records during the basket-to-cart API flow, preventing them from being incorrectly reapplied as new promotions.
- The Search Template API supports filtering by both Tag IDs and Tag Values. It returns a clear, actionable error instead of returning all records when a search, filter, or sort parameter fails validation.
- The Delete Template API enforces a safe-by-default workflow, preventing force deletion of Approved Templates unless the ForceDelete parameter is explicitly provided in the API call.
- You can manage large attribute sets and successfully replace offers without field length errors or null pointer failures when running EPCProductAttribJSONBatchJob.
- GetOffers and GetOfferDetails APIs consistently return the AttributeCategory node when the V2 Attribute Model is enabled, ensuring reliable client integrations even when JSONAttribute\_\_c is null.
- You can deploy products with promotional attribute overrides independently in delta deployments. Post-processing now automatically repopulates override ID references without requiring the associated promotion to be included.