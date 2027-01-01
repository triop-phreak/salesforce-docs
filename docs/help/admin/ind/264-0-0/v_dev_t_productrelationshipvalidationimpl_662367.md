---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f18f86cb0bb4fd619e6ac37fb7f6ac1306d1d07708c85b9d5124d17a2b4bb431
title: ProductRelationshipValidationImpl
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_productrelationshipvalidationimpl_662367.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_productrelationshipvalidationimpl_662367.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 016b280d1214c7b9133e373b1640aa97982beae0e81ba806d2a344805e6eb062
description: Validates line items based on defined product relationships. The implementation checks for required or excluded products when a product is added to the list of line items.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# ProductRelationshipValidationImpl

Validates line items based on defined product relationships. The implementation checks for required or excluded products when a product is added to the list of line items.

This implementation is deprecated. Use ValidationRulesImplementation instead.

For example, you can define a product relationship in which Product A requires Product B. When Product A is added to the line items, ProductRelationshipValdiationImpl checks whether Product B is also in the list of line items. If Product B is missing, then a message appears indicating that Product B is required. Similarly, an error message appears when Product A excludes Product B and both are added to the cart.

**Interface**

ProductValidationInterfaceProductValidationInterface

**Sample Code**

See ProductValidationInterfaceProductValidationInterface.

**Related Implementations**

- DefaultProductValidationImplementationDefaultProductValidationImplementation
- ValidationRulesImplementation
- ValidationRulesFlowImplementationValidationRulesFlowImplementation