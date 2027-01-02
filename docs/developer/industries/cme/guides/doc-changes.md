---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dbfd9d137d0003733279e7c4313c7c7432abed81df5a38c3bc6c930e0fc0063f
title: Documentation Changelog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/doc-changes.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/doc-changes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3c1b4acca08a74996ecbc455aa728bcf784d582434f62f50ff55adaf0efc72f
products:
  - Industry Solutions
---
# Documentation Changelog

This changelog lists documentation changes made in this developer guide.

## September 9, 2026

These documentation changes are new for September 9, 2026.

- Updated [Migration Considerations](https://developer.salesforce.com/docs/industries/cme/guide/comms-migration-consideration-cart.md) to document Product Configuration Procedure (PCP) execution order in Classic Cart APIs versus Standard Cart APIs.
- Updated [Known Limitations for Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/standard-cart-known-limitations.md) and [Use CpqCartDocument](https://developer.salesforce.com/docs/industries/cme/guide/use-cart-document-cpq.md) with PCP execution-order links.

## September 3, 2026

These documentation changes are new for September 3, 2026.

- Updated [Clone Line Items in Cart](https://developer.salesforce.com/docs/industries/cme/guide/comms-clone-line-items-in-cart.md) to document `noResponseNeeded` support from the Winter'27 release.
- Updated [Known Limitations for Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/standard-cart-known-limitations.md) and [Check Feature Compatibility](https://developer.salesforce.com/docs/industries/cme/guide/review-the-considerations.md) to include Classic `cloneItems` `noResponseNeeded` support.
- Updated [Use CpqCartDocument](https://developer.salesforce.com/docs/industries/cme/guide/use-cart-document-cpq.md) to direct customers to `setItemAttributes` when setting attribute values from custom code.
- Updated [Update Items in Cart](https://developer.salesforce.com/docs/industries/cme/guide/comms-update-items-in-cart.md) to extend `DisableAttributeDataTypeValidation` opt-out support through Winter'27 and note removal in Spring'27.
- Updated [Check Feature Compatibility](https://developer.salesforce.com/docs/industries/cme/guide/review-the-considerations.md) and [Known Limitations for Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/standard-cart-known-limitations.md) to mark Bulk Change and Bulk Update as not compatible with Standard Cart APIs.
- Updated [Add Items to Cart](https://developer.salesforce.com/docs/industries/cme/guide/standard_cart/std_comms-add-items-to-cart.md) to document that `UnitPrice` and `ListPrice` in `fieldsToUpdate` persist only when `price` is `false`.
- Documented Classic versus Standard add-to-cart behavior for duplicate pricebook entry IDs on [Add Items to Cart](https://developer.salesforce.com/docs/industries/cme/guide/comms-add-items-to-cart.md) and [Add Items to Cart (Standard)](https://developer.salesforce.com/docs/industries/cme/guide/standard_cart/std_comms-add-items-to-cart.md).
- Expanded product-attachment limitations on [Check Feature Compatibility](https://developer.salesforce.com/docs/industries/cme/guide/review-the-considerations.md), [Migrate to Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/comms-migrate-to-std-cart.md), and [Known Limitations](https://developer.salesforce.com/docs/industries/cme/guide/standard-cart-known-limitations.md).
- Documented ISO versus locale date parsing for Standard Cart APIs on [Create Cart (assetToOrder)](https://developer.salesforce.com/docs/industries/cme/guide/standard_cart/std_comms-create-cart__assettoorder-.md) and Add Items to Cart.

## September 1, 2026

These documentation changes are new for September 1, 2026.

- Expanded [Cart APIs vs Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/comms-cart-based-apis-for-industries-cpq.md#cart-apis-vs-standard-cart-apis) with engine, governor-limit, customization, and response differences.
- Added [Known Limitations for Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/standard-cart-known-limitations.md).
- Updated [Check Feature Compatibility](https://developer.salesforce.com/docs/industries/cme/guide/review-the-considerations.md): multi-play offers are compatible with limitations; Field Settings, `noResponseNeeded`, and `maintainAssetPrice` support is documented for Standard Cart APIs.
- Corrected the Get Cart Items resource URL on [Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/std-cart-get-started.md).
- Updated [Get Started](https://developer.salesforce.com/docs/industries/cme/guide/get-started.md) landing-page typos and added Cart Document and Known Limitations links.
- Updated [Introduction](https://developer.salesforce.com/docs/industries/cme/guide/introduction.md) with the Classic Apex versus Standard core architecture.

## May 15, 2026

These documentation changes are new for May 16, 2026. Included information about:

- Template APIs (Save, Get, Apply, Search, and Delete) (https://developer.salesforce.com/docs/industries/cme/guide/stdcart-api-examples.html)
- Availability and Eligibility Interface (https://developer.salesforce.com/docs/industries/cme/guide/std_comms-get-list-of-products.html)

## February 27, 2026

These documentation changes are new for February 27, 2026.

- Updated [Use CpqCartDocument](https://developer.salesforce.com/docs/industries/cme/guide/use-cart-document-cpq.html) topic.
- Updated [Check Feature Compatibility](https://developer.salesforce.com/docs/industries/cme/guide/review-the-considerations-dc.html)
- Updated [Changes to API Responses](https://developer.salesforce.com/docs/industries/cme/guide/comms-changes-to-api-responses.html)

## December 11, 2025

These documentation changes are new for December 11, 2025.

- Updated [Use CpqCartDocument](https://developer.salesforce.com/docs/industries/cme/guide/use-cart-document-cpq.html) topic.
- Updated [Create Cart (assetToOrder)](https://developer.salesforce.com/docs/industries/cme/guide/std_comms-create-cart__assettoorder-.html) topic.
- Updated [DCG External Client App Setup](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-dcg-connected-app-setup.html) topic.

## September 11, 2025

These documentation changes are new for September 11, 2025.

- Updated [Standard Configure, Price, Quote Web APIs v2 Documentation](https://developer.salesforce.com/docs/industries/cme/references/rn_comms?meta=Summary) topic.
- Included [Access Custom Fields Using Cart Document](https://developer.salesforce.com/docs/industries/cme/guide/use-field-mappers-cart-document.html) topic.
- Migration Considerations [FAQ](https://developer.salesforce.com/docs/industries/cme/guide/comms-migration-consideration-cart.html) topic.

## February 27, 2025

These documentation changes are new for February 27, 2025.

- Updated [Migrate to Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/comms-migrate-to-std-cart.md) topic.
- Included [Optimized Configurations and Settings for Maximum Performance](https://developer.salesforce.com/docs/industries/cme/guide/comms-performances.md) topic.
- Included [FAQ](https://developer.salesforce.com/docs/industries/cme/guide/FAQ.md) topic.

## October 7, 2024

These documentation changes are new for June 14, 2024.

- Included [Communications, Media, and Energy Application Constraints](https://developer.salesforce.com/docs/industries/cme/guide/comms-application-constraints.md) topic.
- Included information about incremental caching feature. See [Execute the Administration Tasks](https://developer.salesforce.com/docs/industries/cme/guide/execute-administration-tasks.md).

## June 14, 2024

These documentation changes are new for June 14, 2024.

- Included [Relies On Relationship Capability](https://developer.salesforce.com/docs/industries/cme/guide/relies_on_capability.md) topic.
- Included information about Diagnostic Tool for Standard Cart APIs. See [Troubleshooting](https://developer.salesforce.com/docs/industries/cme/guide/troubleshooting-cart.md).
- Removed information related to Pricing Plans.

## May 16, 2024

These documentation changes are new for May 16, 2024.

- Included [Cache Management sObjects](https://developer.salesforce.com/docs/industries/cme/guide/comms-t-sobjects-cache-management.md) topic. The cache management mechanism listens to the sObjects listed in the topic.
- Added information about Multi-Edit Multi-Edit Cart Line Items [Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/std-cart-get-started.md).
- Updated reference tab to include information about the endpoints for CPQ and standard cart APIs.

## April 22, 2024

These documentation changes are new for April 22, 2024.

- Updated [Introduction](https://developer.salesforce.com/docs/industries/cme/guide/introduction.md) topic. Included information about CPQ Data Layer Workflow.
- Updated [Troubleshooting](https://developer.salesforce.com/docs/industries/cme/guide/troubleshooting-cart.md) topic. Included information about the diagnostic tool.
- Updated [Enable Standard Digital Commerce](https://developer.salesforce.com/docs/industries/cme/guide/comms-enable-standard-digital-commerce.md) topic.
- Updated [Standard Cart APIs](https://developer.salesforce.com/docs/industries/cme/guide/std-cart-get-started.md) topic. Included resource URL, release version details for the APIs implemented.
- Updated [Run Admin Jobs for Standard Digital Commerce](https://developer.salesforce.com/docs/industries/cme/guide/comms-run-admin-jobs-for-sdc.md) topic. Included information about executing Load API Metadata job.

## April 1, 2024

These documentation changes are new for April 1, 2024.

- Created [Standard Cart API Usage Example](https://developer.salesforce.com/docs/industries/cme/guide/stdcart-api-examples.md) topic. Included information about the following standard cart APIs.
  - Checkout Items in Cart
  - Remove Items from Cart
  - Delete Applied Promotion Items
  - Delete Discounts
- Updated [Check Feature Compatibility](https://developer.salesforce.com/docs/industries/cme/guide/review-the-considerations.md)
