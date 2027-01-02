---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5180708b7880dc164e3c26463bbb9f6fe5675624e0cb4038b1ac4cca9a5dcb5c
title: Discovery Framework Metadata API Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/discovery-framework-metadata-api-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/discovery-framework-metadata-api-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b30261615c368044098902264b92009b76685fc59a2e0e155da52d2f7335f2ce
products:
  - Industry Solutions
---

# Discovery Framework Metadata API Types

Metadata API enables you to access some types and feature settings that you can customize in the user interface.

For more information about Metadata API and to find a complete reference of existing metadata types, see **[Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/)**.

The following list links to reference information for these metadata types.

- [AssessmentQuestion](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_assessmentquestion.htm)

  Represents the container object that stores the questions required for an assessment.

- [AssessmentQuestionSet](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_assessmentquestionset.htm)

  Represents the container object for Assessment Questions.

- [DocumentCategory](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_documentcategory.htm)

  Represents a document category.

- [DocumentCategoryDocumentType](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_documentcategorydocumenttype.htm)

  Represents the junction between a DocumentCategory and a DocumentType. Puts a DocumentType in a DocumentCategory.

- [DocumentType](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_documenttype.htm)

  Represents a document type.

- [Supported Metadata Channels](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/discovery-framework-channels.md)

  In Discovery Framework, you can create questions and question sets to categorize questions, and you can move such a dataset across multiple orgs. A metadata wrapper is automatically created for these objects.

- [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm)

  Represents the metadata associated with a flow that encompasses the flow's structure, logic, and run-time behavior.

  - [Flow for Discovery Framework](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/discovery-framework-flow-metadata-api.md)

    Discovery Framework exposes additional actionType values for the FlowActionCall Metadata type.
