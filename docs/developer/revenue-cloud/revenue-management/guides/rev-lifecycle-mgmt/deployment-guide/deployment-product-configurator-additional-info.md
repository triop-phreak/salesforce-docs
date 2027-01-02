---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7aea399d607d7c84484c6d6843699e424c5a945e8a3b58c69e15c803ce75df75
title: Product Configurator Additional Information
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-product-configurator-additional-info.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-product-configurator-additional-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3c022b18a8b5f2d9f26f04af8b27632ab28e9d1528caec85ed3f67a0b462fac
products:
  - Revenue Cloud
---

# Product Configurator Additional Information

Get to know additional deployment information for Product Configurator in Revenue Cloud, including active or inactive states, object information, and migration considerations.

## Object-Specific Information

|Object Name|Object API|Notes|
|-----------|----------|-----|
|Product Configuration Rule|ProductConfiguration​Rule|ProductConfigurationRule has a Binary Large Object (BLOB) for the rule content. ConfigurationRuleDefinition contains a JSON with the rules details. The BLOB references product IDs, which can't be migrated as is. You must use the [npm migration utility](https://www.npmjs.com/package/rev-config-rule-migrator?activeTab=code) for the migration. ProductConfigurationRule has a status field.|
|Product Configuration Flow|ProductConfiguration​Flow|ProductConfigurationFlow has a status field. You don't require an API to set the status.|
|ExpressionSet​ConstraintObj|ExpressionSet​ConstraintObj|The ExpressionSet for Constraints has a status field. The ReferenceObjectId lookup field is polymorphic and references object IDs.|

## Other Information

-   You can't update rules in active status.
-   Product catalog management data must be migrated before the associations (ExpressionSetConstraintObj) are migrated and before the Business Rules Engine rules (ProductConfigurationRule) are migrated. When updating an Expression Set (Constraint Model), the target must be deactivated.
-   Cross-Module Synchronization—Constraint Modeling Language (CML) and Business Rules Engine rules both reference product catalog management data. This data must be migrated before the business rules or the constraint rules.
-   These components have dependencies on Industries common features.

    -   Business Rules Product Configuration Rules—Business Rules Engine and Context Service
    -   Constraint Builder Product Configuration Rules—Expression Set and Context Service
    -   Product Configurator—Flow

In a future version of this guide, we plan to add information for moving Constraint Modeling Language (CML) code and related expression sets.

