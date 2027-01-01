---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba29a4d9400527497e41cc180874f73bfa6c971d92aeac3decc3aa13e400ef17
title: Promotion Context Definition Customizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_context_service_definition_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_context_service_definition_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80f0b011905f51ac15855f091a75d7a35b27c65305258089505b7a93be87f2e3
description: Salesforce admins configure context definitions based on their company's unique business needs. Based on the requirements that marketing managers have for their promotions' configuration and that system integrators have for the Eligible Promotions API, the admin customizes the context definition for promotions.
products:
  - Marketing
release: "264"
---
# Promotion Context Definition Customizations

Salesforce admins configure context definitions based on their company's unique business needs. Based on the requirements that marketing managers have for their promotions' configuration and that system integrators have for the Eligible Promotions API, the admin customizes the context definition for promotions.

- **[Context Definition Customizations to Display Custom Promotion Information to Customers](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_context_service_custom_promotion_fields.htm&release=264.0.0&type=5)**  
    If marketing managers want to display custom promotion information such as terms and conditions to customers, admins can customize the promotion's context definition to display information for custom promotion fields.
- **[Context Definition Customizations for Custom Product Attributes](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_context_service_attributes.htm&release=264.0.0&type=5)**  
    With Build Your Own Promotion promotion template, marketing managers can create product attribute-based promotion rules such as get 10% off on buying a 512-GB phone. Companies can choose to either use Product Catalog Management or use their own configuration to create product attributes. If a company decides to go ahead with their own product attribute configuration, then the admin must create a custom object that relates products with their attributes. And map the lookup fields of the custom object to attributes in their promotion context definitions.