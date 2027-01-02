---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 797d909e024442e923dd2b9ce6da142fadcef8a143b1061323dd4ff754e22c3f
title: aiaccelerator Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/ai-accelerator/apex-namespace/ns-aiaccelerator/apex-namespace-aiaccelerator.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-namespace-aiaccelerator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 451e6b48301d07113e2e8d76bba6875e0dcd6543e47b30b814e19f9a42466a86
products:
  - Industry Solutions
---

# aiaccelerator Namespace

The `AiAccelerator` namespace provides an interface for overriding the default feature extractor.

| Required Editions                                                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Available in: Lightning Experience                                                                                                                                                         |
| Available when admin settings for AI Accelerator and for the product related to the use case are enabled. The Salesforce org must have the CRM Plus license and the product’s CRM license. |

The following are the classes in the `AiAccelerator` namespace.

- **[CustomFeatureExtractor Interface](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/customfeatureextractor/apex-interface-aiaccelerator-customfeatureextractor.md#customfeatureextractor-interface)**

  Use the custom apex-based feature extractor interface to override or extend the default feature extractor implementation.
