---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 721a80c57a3dda0cf120411ca1d8bb675c739f2e5ff790ec7defa4aa69b61574
title: Scoring Framework Tooling Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/scoring-framework/setup-objects/scoring-framework-tooling-apis-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/scoring-framework-tooling-apis-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c609dc6bf8ef7d2df0882a61d745e4bd8727b47407eaa6a6d5eda80d4cf4925d
products:
  - Industry Solutions
---

# Scoring Framework Tooling Objects

Tooling API exposes metadata used in developer tooling that you can access through REST or SOAP. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata. For more information about Tooling API objects and to find a complete reference of all the supported objects, see [Introducing Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm).

| Required Editions                                                                                                                                                                                                             |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                                                                                                            |
| Available with the AI Accelerator User permission set when Scoring Framework is enabled for Industries Cloud Einstein from Salesforce Setup. The Salesforce org must have the CRM Plus license and the product’s CRM license. |

- **[AINaturalLangProcessRslt](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-ainaturallangprocessrslt.md)**

  Represents information about the object that stores the result of a natural language processing (NLP) operation. This object is available in API version 57.0 and later.

- **[AIScoringModelDefinition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-aiscoringmodeldefinition.md)**

  Represents information about a machine learning model that’s used by the Scoring Framework for Industries Cloud Einstein. The machine learning model is used for scoring, including its configuration. This object is available in API version 57.0 and later.

- **[AIScoringModelDefVersion](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-aiscoringmodeldefversion.md)**

  Represents information about a version of an AI scoring model that’s used by the Scoring Framework for Industries Cloud Einstein. This object is available in API version 57.0 and later.

- **[AIScoringStep](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-aiscoringstep.md)**

  Represents information about a step associated with an AI scoring model version that’s used by the Scoring Framework for Industries Cloud Einstein. This object is available in API version 57.0 and later.
