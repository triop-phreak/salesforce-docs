---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9aba73580be52530f314755cd09e0554a8987eb6f206b1777ae43d38393b742
title: Sfdc_Enablement Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-sfdc-enablement/apex-namespace-sfdc-enablement.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-sfdc-enablement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bec7e2dcd3767ce45944ece226365761a81f2452bd28a619aa3a8895718f345a
products:
  - Salesforce Platform
---

# Sfdc_Enablement Namespace

The `sfdc_enablement` namespace provides classes for creating custom learning items to implement custom exercise types in Enablement programs. Lightning web components are used to render the custom exercises on Program Builder.

The following are the classes in the `sfdc_enablement` namespace.

-   **[LearningEvaluation Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/learningevaluation/apex-class-sfdc-enablement-learningevaluation.md#learningevaluation-class)**  


    Contains methods to retrieve and update details that are required to evaluate a learning item.

-   **[LearningEvaluationResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/learningevaluationresult/apex-class-sfdc-enablement-learningevaluationresult.md#learningevaluationresult-class)**  


    Represents a user’s progress and progress status of a custom exercise in an Enablement program.

-   **[LearningItemEvaluationHandler Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/learningitemevaluationhandler/apex-class-sfdc-enablement-learningitemevaluationhandler.md#learningitemevaluationhandler-class)**  


    Contains methods to customize the evaluation process of a learning item.

-   **[LearningItemProgressStatus Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/learningitemprogressstatus/apex-enum-sfdc-enablement-learningitemprogressstatus.md)**  


    Represents the status of a user’s progress for a learning item in an Enablement program.

-   **[LearningItemSerializeDeserializer Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/learningitemserializedeserializer/apex-class-sfdc-enablement-learningitemserializedeserializer.md#learningitemserializedeserializer-class)**  


    Serializes and deserializes the content associated with a custom exercise when migrating an Enablement program from one org to another.


