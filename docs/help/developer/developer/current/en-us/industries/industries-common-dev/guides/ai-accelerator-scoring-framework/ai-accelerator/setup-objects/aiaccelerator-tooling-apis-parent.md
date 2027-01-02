---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae94c503d27a3c7a3db1b15862149217720988b6cdf7fe0b755ea798d1740d7f
title: AI Accelerator Tooling Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/ai-accelerator/setup-objects/aiaccelerator-tooling-apis-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/aiaccelerator-tooling-apis-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 382432f91a41bd9956cd1f18c31545e6f69b0079d987b030d40fdef1682b099b
products:
  - Industry Solutions
---

# AI Accelerator Tooling Objects

Tooling API exposes metadata used in developer tooling that you can access through REST or SOAP. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata. For more information about Tooling API objects and to find a complete reference of all the supported objects, see [Introducing Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm).

| Required Editions                                                                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                                                                             |
| Available when the admin settings for AI Accelerator and for the product related to the use case are enabled. The Salesforce org must have the CRM Plus license and the product’s CRM license. |

- **[AIFeatureExtractor](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-aifeatureextractor.md)**

  Represents information about the feature extractor that’s used to extract the data required by the machine learning model for making predictions. This object is available in API version 55.0 and later.

- **[AIUsecaseDefinition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-aiusecasedefinition.md)**

  Represents a collection of fields that are used to set up the use case for which real-time predictions are to be made. This object is available in API version 55.0 and later.

- **[AIUsecaseFieldMapping](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-aiusecasefieldmapping.md)**

  Represents information about the field mapping that’s used to save the extracted features, scores, insights, and recommendations for a prediction. This object is available in API version 55.0 and later.

- **[AIUsecaseModel](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-aiusecasemodel.md)**

  Represents information about the object that stores the machine learning models that generate predictions for use cases. This object is available in API version 55.0 and later.
