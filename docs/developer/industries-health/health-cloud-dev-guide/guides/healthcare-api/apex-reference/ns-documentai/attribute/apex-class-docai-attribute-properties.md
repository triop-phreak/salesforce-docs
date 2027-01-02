---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 750d2cf3718f4816ba5482e2fa4f28dcc313a9dd2c6bec2ab4ca2dc35aff4d74
title: Attribute Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-documentai/attribute/apex-class-docai-attribute-properties.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-class-docai-attribute-properties.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7105cd13912f60ae115324d9ccf91a474d3ab51d470a1cede1c8c9230b6a34a7
products:
  - Health
---

# Attribute Properties

The following are properties for `attribute`.

-   **[attributeName](https://developer.salesforce.com/docs/apex-reference/ns-documentai/attribute/apex-class-docai-attribute-attributename.md)**  


    The standardized or canonical name used to identify this attribute within the extraction context.

-   **[confidenceScore](https://developer.salesforce.com/docs/apex-reference/ns-documentai/attribute/apex-class-docai-attribute-confidencescore.md)**  


    The confidence score assigned by the extraction model for this field value.

-   **[fieldApiName](https://developer.salesforce.com/docs/apex-reference/ns-documentai/attribute/apex-class-docai-attribute-fieldapiname.md)**  


    The API name of the field to which the extracted value corresponds.

-   **[fieldType](https://developer.salesforce.com/docs/apex-reference/ns-documentai/attribute/apex-class-docai-attribute-fieldtype.md)**  


    The data type of the field (for example, String, Date, Number).

-   **[isExistingParentReferenced](https://developer.salesforce.com/docs/apex-reference/ns-documentai/attribute/apex-class-docai-attribute-isexistingparentreferenced.md)**  


    Indicates whether the attribute refers to an already existing parent record in the system.

-   **[matchingRecords](https://developer.salesforce.com/docs/apex-reference/ns-documentai/attribute/apex-class-docai-attribute-matchingrecords.md)**  


    The list of potential matching records for this identified attribute during duplicate detection or matching.

-   **[parentReferenceId](https://developer.salesforce.com/docs/apex-reference/ns-documentai/attribute/apex-class-docai-attribute-parentreferenceid.md)**  


    The reference identifier of the parent node associated with this attribute.

-   **[value](https://developer.salesforce.com/docs/apex-reference/ns-documentai/attribute/apex-class-docai-attribute-value.md)**  


    The extracted value for the field.


