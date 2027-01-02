---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecf29bb29695a981cf7a838f628f76bc5486f905e19860e19f8a513435fe947e
title: Metadata Wizard
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/metadata-wizard/apex/apex-introduction.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/apex-introduction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e26321ea9b48b9c3c9150f63abb30a28dc88d7d0a6ca0c77001bf3fbc7a6f303
products:
  - Consumer Goods
---

# Metadata Wizard

The MetadataWizard is designed as a library that can be used to build simple wizard pages that are rendered to the user based on the defined wizard metadata. This document describes the NewPromotionWizardCallable APEX Class created for providing data for the New Promotion Metadata Driven wizard.

## Introduction

The MetadataWizard engine reads the wizard configuration metadata. It uses the components defined in it's repository to create the required component instances for user interaction. The MetadataWizard engine handles interactions with the wizard buttons (Submit and Cancel).

MetadataWizard execution consists of the following components:

|Components|Description|
|----------|-----------|
|Wizard Metadata|The configurable part of the wizard, where the various components are defined. The components are defined to render and also to interact between each other. For more information, see [Metadata Definition](https://developer.salesforce.com/docs/industries/retail-api/metadata-definition.md)|
|Result Object|The final object that will be returned by the Metadata wizard after execution. Each component in the wizard sets one or more attributes into this output object. Components define where the values are set in the output object through a metadata property outputProperty.|
|Component Value|The value that the component exposes for the wizard instance is used to achieve communication between components through the use of expressions in their metadata properties. Whenever a component value changes, it notifies the new value to the other components referencing it (using expressions). It then re-renders the values to ensure that the new metadata values are reflected.|

-   **[Metadata Definition](https://developer.salesforce.com/docs/industries/retail-api/metadata-definition.md)**  


    This topic describes the metadata structure and the available wizard components that can be used to build wizards.

-   **[Metadata Wizard Expression](https://developer.salesforce.com/docs/industries/retail-api/metadata-expression.md)**  


    Expressions provide dynamic values to Wizard Components. Wizard Components accept expressions in some of their metadata properties. With expressions, you can also access instance values of other Wizard Components and dynamically set the metadata attributes, and create conditions. When a Wizard Component has an expression as a metadata attribute, the Wizard Component gets re-rendered every time the expression value changes.

-   **[Metadata Components](https://developer.salesforce.com/docs/industries/retail-api/metadata-components.md)**  


    This topic describes the list of available components that can be used on metadata-driven wizards.

-   **[Promotion Wizard Input Structure](https://developer.salesforce.com/docs/industries/retail-api/apex/newpromotionwizardinputstructure.md)**  


    This document describes the input that SmartUI generates when initializing the new metadata-driven promotion wizard. SmartUI extracts information on where the user clicked when launching the wizard in order to provide as much information as possible to the wizard so it can be used to provide sensible defaults.


