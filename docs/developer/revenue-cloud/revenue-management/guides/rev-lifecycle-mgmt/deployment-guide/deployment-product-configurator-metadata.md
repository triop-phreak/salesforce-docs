---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 933ddd6dc2e35864e8aa43df64e3d18b81f0fa002ae3c8a9855e6b03e0c1fc57
title: Product Configurator Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-product-configurator-metadata.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-product-configurator-metadata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03a0f7d1489c6339aadbb40dbb31dddd882434aef7abea6fc7f3327de67e41cf
products:
  - Revenue Cloud
---

# Product Configurator Metadata

This table provides the metadata deployment reference for Product Configurator in Revenue Management, including setup paths and configuration details.

|Type|Label|Setup Path|Comments|
|----|-----|----------|--------|
|Setup|Context Service|Context Service > Context Service Settings|Enable (prerequisite to Product Configurator).|
|Setup|Configure Products at Runtime|Setup > Feature Settings > Revenue Cloud > Revenue Settings| |
|Setup|Set Up Configuration Rules with Business Rules Engine|Setup > Feature Settings > Revenue Cloud > Revenue Settings|Standard Configurator Prerequisite: Create a Rule Library Version ([Set Up Configurator With Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_configuration_rules.htm))|
|Setup|Set Up Configuration Rules and Constraints with Constraints Engine|Setup > Feature Settings > Revenue Cloud > Revenue Settings| |
|Setup|Transaction processing for quotes and orders|Setup > Feature Settings > Revenue Cloud > Revenue Settings|If both Business Rules Engine and Constraint Builder are enabled in the org, ConstraintBuilder is used. Exception is Transaction Processing Type on Quotes and Orders override.|
|Setup|Set Up Asset Context for Product Configurator|Setup > Feature Settings > Revenue Cloud > Revenue Settings| |
|Custom Field|ConstraintEngine​Node​Status (Text Area (Long), length 5000)|Setup > Object Manager > Quote Line Item|Prerequisite for Constraint Builder.|
|Custom Field|ConstraintEngine​Node​Status (Text Area (Long), length 5000)|Setup > Object Manager > Order Product|Prerequisite for Constraint Builder.|
|Custom Field|ConstraintEngine​Node​Status (Text Area (Long), length 5000)|Setup > Object Manager > Asset Action Source|Prerequisite for Constraint Builder.|
|Context Mapping|ConstraintEngine​Node​Status|Setup > Feature Settings > Context Definitions > [Context]|Map the three custom fields, which are mentioned in the previous rows, with the ConstraintEngineNodeStatus tag.|
|Permission Set|Product Configurator|Setup > Users > Permission Sets| |
|Permission Set|Product Configuration Rules Designer|Setup > Users > Permission Sets|Prerequisite for Business Rules Engine Configurator.|
|Permission Set|Product Configuration Constraints Designer|Setup > Users > Permission Sets|Prerequisite for Constraint Builder.|
|Flow|Default Product Configurator Flow|Setup > Flow|Supports Flow version, and activation or deactivation. Other Flows can be created.|

