---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2fcac327ec9727a2c8f2a747aaddfc6d10e0468d8d8afb4bf76e72fd787d487
title: DocumentAI Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-documentai/apex-namespace-documentai.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-namespace-documentai.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69d47fc6e97868d0e0b0a667c5b6f2e99ec9e1fc89f6d29a6d1ac268b865713c
products:
  - Health
---

# DocumentAI Namespace

The `DocumentAI` namespace provides classes for Document AI to process and extract data from documents, including configurations for duplicate detection, post-transformation, and post-save processing.

The `DocumentAI` namespace includes these classes and interfaces.

-   **[Error](https://developer.salesforce.com/docs/industries/apex-reference/ns-documentai/error/apex-class-docai-error.md)**  


    Represents an error encountered during Document AI processing.

-   **[DuplicateRuleConfiguration](https://developer.salesforce.com/docs/industries/apex-reference/ns-documentai/duplicateruleconfiguration/apex-class-docai-duplicate-rule-config.md)**  


    Represents the configuration used to perform duplicate detection during Document AI processing.

-   **[DuplicateObjectConfiguration](https://developer.salesforce.com/docs/industries/apex-reference/ns-documentai/duplicateobjectconfiguration/apex-class-docai-duplicate-object-config.md)**  


    Represents the duplicate detection configuration for a specific entity in Document AI processing.

-   **[PostTransformInput](https://developer.salesforce.com/docs/industries/apex-reference/ns-documentai/posttransforminput/apex-class-docai-post-transform-input.md)**  


    Represents the input payload provided to the Document AI post-transform process.

-   **[PostTransformResult](https://developer.salesforce.com/docs/industries/apex-reference/ns-documentai/posttransformresult/apex-class-docai-post-transform-result.md)**  


    Represents the output returned from the Document AI post-transform process.

-   **[ExtractionMetadata](https://developer.salesforce.com/docs/industries/apex-reference/ns-documentai/extractionmetadata/apex-class-docai-extraction-metadata.md)**  


    Represents additional metadata returned during Document AI processing, including matching resolution details and manual review requirements.

-   **[Node](https://developer.salesforce.com/docs/industries/apex-reference/ns-documentai/node/apex-class-docai-node.md)**  


    Represents a structured entity node in Document AI processing, containing object details, extracted attributes, and potential matching record information.

-   **[MatchingRecord](https://developer.salesforce.com/docs/industries/apex-reference/ns-documentai/matchingrecord/apex-class-docai-matching-record.md)**  


    Represents a potential existing record identified during Document AI matching or duplicate detection.

-   **[Attribute](https://developer.salesforce.com/docs/industries/apex-reference/ns-documentai/attribute/apex-class-docai-attribute.md)**  


    Represents an extracted field-level attribute within a Document AI node, including its value, metadata, confidence score, and potential matching information.

-   **[PostSaveInput](https://developer.salesforce.com/docs/industries/apex-reference/ns-documentai/postsaveinput/apex-class-docai-post-save-input.md)**  


    Represents the input payload for the Document AI post-save process, containing version information and saved record details.

-   **[SavedRecordDetail](https://developer.salesforce.com/docs/industries/apex-reference/ns-documentai/savedrecorddetail/apex-class-docai-saved-record-detail.md)**  


    Represents a record that was created or updated during Document AI processing and is included in the post-save context.

-   **[PostSaveResult](https://developer.salesforce.com/docs/industries/apex-reference/ns-documentai/postsaveresult/apex-class-docai-post-save-result.md)**  


    Represents the output returned from the Document AI post-save process, including status and error details.

-   **[BatchProcessor](https://developer.salesforce.com/docs/industries/apex-reference/ns-documentai/apex-class-docai-batch-processor.md)**  


    This is schedule apex used to schedule the batch job for batch document ai.

-   **[ObjectConfig](https://developer.salesforce.com/docs/industries/apex-reference/ns-documentai/objectconfig/apex-class-docai-object-config.md)**  


    A configuration wrapper class for Document AI operations.


