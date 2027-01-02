---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa8c6594be48e323a6c365c2d3b47a24d5358f8e61ff5157a721e82bad14b3bf
title: Check Feature Compatibility
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/review-the-considerations-dc.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/review-the-considerations-dc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90b2a75cef494423cf45ad5ab21211d7a4213d58f23eff3f2fd168e9247d8b7e
products:
  - Industry Solutions
---
# Check Feature Compatibility

Following table lists features which are compatible with standard digital commerce APIs. If you're using features that are not supported, we recommend that you do not enable the standard digital commerce APIs.

| Feature / Capability                                  | Compatibity with Standard Digital Commerce API |
| ----------------------------------------------------- | ---------------------------------------------- |
| Cost And Margin                                       | Compatible                                     |
| Attribute Bindings                                    | Compatible                                     |
| Attribute Based Pricing                               | Compatible                                     |
| Usage Based Pricing                                   | Compatible                                     |
| Multiple language Catalog Support                     | Compatible                                     |
| Time Plan and Policy                                  | Compatible                                     |
| Offer Specification                                   | Compatible                                     |
| Product Versioning                                    | Compatible                                     |
| The `fields` parameter                                | Not Supported                                  |
| V1 Attribute model                                    | Not Supported                                  |
| Multiple Currency                                     | Not Supported                                  |
| Loyalty                                               | Not Supported                                  |
| Context Mapping Initialisation Type - `Type In`       | Not Supported                                  |
| Context Mapping Initialisation Type - `Scope Sobject` | Not Supported                                  |

**note:** - To enable the Product Versioning feature, customers must contact their Account Executives (AEs). Starting with the Winter'26 release, any new customer attempting to enable this feature will receive an error message instructing them to contact their AE.
- The Custom Expression mode in RuleSet is not supported when standard digital commerce APIs are enabled.
- Base Pricing Adjustments are not supported with Standard DC APIs.
