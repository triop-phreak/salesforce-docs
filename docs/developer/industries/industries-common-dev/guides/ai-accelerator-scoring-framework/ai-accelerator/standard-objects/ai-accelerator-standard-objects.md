---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa8f12df4c9382a3e034e8ebb10beee863b6d1a3a57951d1655c9f14054560aa
title: AI Accelerator Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/ai-accelerator/standard-objects/ai-accelerator-standard-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ai-accelerator-standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1056ae8437ffd7f137f3c9a806ee947d0087362f008f7d67f0e5ae5ace60bcef
products:
  - Industry Solutions
---

# AI Accelerator Standard Objects

Use the standard objects to configure your use case by defining the feature extractor, the machine learning model, and the objects and fields for saving the prediction results for your use case.

| Required Editions                                                                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                                                                             |
| Available when the admin settings for AI Accelerator and for the product related to the use case are enabled. The Salesforce org must have the CRM Plus license and the product’s CRM license. |

- **[AIFeatureExtractor](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-aifeatureextractor.md)**

  Represents information about the feature extractor that’s used to extract the input data required for making predictions.This object is available in API version 55.0 and later.

- **[AIUsecaseDefinition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-aiusecasedefinition.md)**

  Represents a collection of fields to set up the use case for which real-time predictions are to be made. This object is available in API version 55.0 and later.

- **[AIUsecaseFieldMapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-aiusecasefieldmapping.md)**

  Represents information about the field mapping that’s used to save extracted features, prediction scores, insights about the predictions, and suggestions to improve the prediction scores. This object is available in API version 55.0 and later.

- **[AIUsecaseModel](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-aiusecasemodel.md)**

  Represents information about the machine learning models that generate predictions for your use case. This object is available in API version 55.0 and later.
