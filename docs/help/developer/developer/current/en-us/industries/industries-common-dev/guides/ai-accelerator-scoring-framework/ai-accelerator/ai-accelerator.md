---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cff5a0681a21a213a1ed452f21fc2b9d71b48a7526aee84a9a9f9197e3cfef9c
title: AI Accelerator
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/ai-accelerator/ai-accelerator.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/ai-accelerator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a587dad943fb79f6e29b2aa444859b73a476419b04c3c25892b2c3fa7f9456cd
products:
  - Industry Solutions
---

# AI Accelerator

Building machine learning use cases becomes quick, easy, and more maintainable with AI Accelerator. Customize the default configuration of your use cases by updating the machine learning models and feature extractors that suit your requirements. Save the extracted features and scoring responses. Use the AI Accelerator Connect API to generate predictions in real time.

- **[AI Accelerator Standard Objects](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/standard-objects/ai-accelerator-standard-objects.md)**

  Use the standard objects to configure your use case by defining the feature extractor, the machine learning model, and the objects and fields for saving the prediction results for your use case.

- **[AI Accelerator Platform Event](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/platform-events/ai-accelerator-platform-event.md)**

  Use the AIScoringStatusEvent event to notify subscribers after a scoring job is processed.

- **[AI Accelerator Business REST APIs](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/business-apis/ai-accelerator-apis.md)**

  Use the AI Accelerator Business APIs to get real-time score predictions for a machine learning use case model. You can access AI Accelerator APIs using REST endpoints. These REST APIs follow similar conventions as Connect REST APIs.

- **[AI Accelerator Predictions API Using Apex](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/business-apis/ai-accelerator-request-using-apex.md)**

  This AI Accelerator Predictions API is also exposed to Apex. You can access/invoke this API from within your Apex class to get realtime prediction results.

- **[Apex Reference](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/apex-namespace/aiaccelerator-apex-reference.md)**

  This Apex reference goes into detail about the built-in Apex `ConnectApi` classes and interfaces.

- **[AI Accelerator Metadata Types](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/metadata-types/aiaccelerator-metadata-apis-parent.md)**

  Use the AI Accelerator metadata types to set up your machine learning use case. Define machine learning models, feature extractors, and the objects and fields for saving the prediction results for your use case.

- **[AI Accelerator Tooling Objects](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/setup-objects/aiaccelerator-tooling-apis-parent.md)**

  Tooling API exposes metadata used in developer tooling that you can access through REST or SOAP. Tooling API’s SOQL capabilities for many metadata types allow you to retrieve smaller pieces of metadata. For more information about Tooling API objects and to find a complete reference of all the supported objects, see [Introducing Tooling API](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/intro_api_tooling.htm).
