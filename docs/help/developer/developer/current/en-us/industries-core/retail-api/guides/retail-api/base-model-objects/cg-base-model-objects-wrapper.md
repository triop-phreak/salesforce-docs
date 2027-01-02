---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a98b989f1eb3d1fbf86f4b5ef111b25402e268d22a06605bd9fbe5d8999dbd0e
title: Base Model Objects for Retail Execution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-objects-wrapper.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-objects-wrapper.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51e344d002b88b8ccb85398bc14a6e5c84624e4c9f6bb9be03d4ad718a600c82
products:
  - Consumer Goods
---


# Base Model Objects for Retail Execution

Objects in the Retail Execution base data model.

-   **[ActionPlan](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-actionplan.md)**

    Represents the instance of an action plan, a set of tasks created from an action plan template. This object is available in API version 44.0 and later.

-   **[ActionPlanItem](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-actionplanitem.md)**

    Represents the instance of an action plan item. This object is available in API version 44.0 and later.

-   **[ActionPlanTemplate](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-actionplantemplate.md)**

    Represents the instance of an action plan template. This object is available in API version 60.0 and later.

-   **[ActionPlanTemplateItem](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-actionplantemplateitem.md)**

    Represents the instance of an item on an action plan template version. This object is available in API version 44.0 and later.

-   **[ActionPlanTemplateVersion](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-actionplantemplateversion.md)**

    Represents the version of an action plan template. This object is available in API version 44.0 and later.

-   **[AssessmentIndicatorDefinition](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-assessmentindicatordefinition.md)**

    Define parameters that act as markers of compliance for retail tasks to compare target and actual values. This object is available in API version 47.0 and later.

-   **[AssessmentTask](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-assessmenttask.md)**

    Perform activities such as planogram check, inventory check, promotion check, in-store survey, or custom task in stores to capture information. This object is available in API version 47.0 and later.

-   **[AssessmentTaskDefinition](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-assessmenttaskdefinition.md)**

    Associate an assessment task with an assessment indicator definition. This object is available in API version 48.0 and later.

-   **[AssessmentTaskIndDefinition](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-assessmenttaskinddefinition.md)**

    Associate an assessment indicator definition with an assessment task definition.This object is available in API version 48.0 and later.

-   **[AssessmentTaskOrder](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-assessmenttaskorder.md)**

    Define an order activity that the sales rep can perform during a visit to the stores. This object is available in API version 47.0 and later.

-   **[Assortment](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-assortment.md)**

    Represents a list of products that are eligible for sale in a store. This object is available in API version 47.0 and later.

-   **[AssortmentProduct](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-assortmentproduct.md)**

    Associate products to an assortment. This object is available in API version 47.0 and later.

-   **[DeliveryTask](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-deliverytask.md)**

    Represents information about shipments and orders to be delivered to a store in a visit. This object is available in API version 50.0 and later.

-   **[InStoreLocation](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-instorelocation.md)**

    Create locations within a retail store’s layout such as aisles, shelves, or backrooms. This object is available in API version 47.0 and later.

-   **[Promotion](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-promotion.md)**

    Create promotional activities that are either part of a campaign or isolated targeted promotions to run at retail stores. This object is available in API version 47.0 and later.

-   **[PromotionChannel](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-promotionchannel.md)**

    Associate a promotion with a store, store group, or an account. This object is available in API version 47.0 and later.

-   **[PromotionProduct](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-promotionproduct.md)**

    Associate a promotion with a product. This object is available in API version 47.0 and later.

-   **[PromotionProductCategory](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-promotionproductcategory.md)**

    Associate a promotional activity with a product category. This object is available in API version 47.0 and later.

-   **[RetailStore](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-retailstore.md)**

    Create records for physical retail stores associated to business accounts. This object is available in API version 47.0 and later.

-   **[RetailStoreGroupAssignment](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-retailstoregroupassignment.md)**

    Represents a junction between a retail store and a retail store group. This object is available in API version 52.0 and later.

-   **[RetailStoreKpi](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-retailstorekpi.md)**

    Map store groups to assessment indicator definition, products, and in-store location categories and define targets. Targets are the expected compliance values for each assessment indicator definition, which is a parameter based on which markers of compliance are decided for a task. This object is available in API version 47.0 and later.

-   **[RetailVisitKpi](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-retailvisitkpi.md)**

    Capture the actual information during a visit against the defined assessment indicator definition and target values. This object is available in API version 47.0 and later.

-   **[SignatureTask](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-signaturetask.md)**

    Represents the signature-related information that a visitor captures as part of a visit. This object is available in API version 50.0 and later.

-   **[StoreActionPlanTemplate](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-storeactionplantemplate.md)**

    Associate an action plan template with a store. This object is available in API version 48.0 and later.

-   **[StoreAssortment](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-storeassortment.md)**

    Associate an assortment to either a store, a store group, or an account. This object is available in API version 47.0 and later.

-   **[StoreProduct](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-storeproduct.md)**

    Associate a product to a retail store or to a specific in-store location. This object is available in API version 47.0 and later.

-   **[VehicleUserAssignment](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-vehicleuserassignment.md)**

    Represents the assignment of a vehicle to a driver. Vehicle is a moving location. This object is available in API version 51.0 and later.

-   **[Visit](https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-visit.md)**

    Track information related to a field rep’s visit to a retail store where they perform retail activities. This object is available in API version 47.0 and later.
