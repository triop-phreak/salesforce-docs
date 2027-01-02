---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 804d0304f84b629c990b1b03b92d64dd4a26aa1d74fae02b47a43a23717c97c3
title: ObjectConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-documentai/objectconfig/apex-class-docai-object-config.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-docai-object-config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 475592fc0f4ab734f31d69767aaadef5bfc218e81c76bd31dd8dd8e8fe19b7d4
products:
  - Health
---

# ObjectConfig

A configuration wrapper class for Document AI operations.

This class defines the resolution strategies used when matching extracted document entities, specifically providing configuration for both node-level and field-level matching.

## Namespace

[documentai](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/apex-namespace-documentai.md)

-   **[ObjectConfig Properties](https://developer.salesforce.com/docs/apex-reference/ns-documentai/objectconfig/apex-class-docai-obj-config-properties.md)**  


    The following are properties for `objectConfig`.

-   **[fieldMatchingResolutionStrategy](https://developer.salesforce.com/docs/apex-reference/ns-documentai/objectconfig/apex-class-docai-obj-config-fieldmatchingresolutionstrategy.md)**  


    The resolution strategy applied when matching extracted document entities at the field level.

-   **[nodeMatchingResolutionStrategy](https://developer.salesforce.com/docs/apex-reference/ns-documentai/objectconfig/apex-class-docai-obj-config-nodematchingresolutionstrategy.md)**  


    The resolution strategy applied when matching extracted document entities at the node level.

-   **[objectApiName](https://developer.salesforce.com/docs/apex-reference/ns-documentai/objectconfig/apex-class-docai-obj-config-objectapiname.md)**  


    The API name of the entity associated with the Document AI configuration.


