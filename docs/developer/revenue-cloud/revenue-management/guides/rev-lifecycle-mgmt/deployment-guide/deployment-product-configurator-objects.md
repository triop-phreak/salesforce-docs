---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2b3b7d4e844853e60c4cb0808ebf46704f84903824d915e1e801575a323ffb2
title: Product Configurator Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-product-configurator-objects.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-product-configurator-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 423d87c80a9339a9aec5acb48ca2343f23112b8d0421b5e0780b27449a8734b0
products:
  - Revenue Cloud
---

# Product Configurator Objects

This table provides the object deployment sequence and properties for Product Configurator in Revenue Management, including object types, API names, deployment sequences, and lookup fields.

|Object Use Type|Object Name|Object API|Deployment Sequence|Lookup Fields (Foreign Keys)|
|---------------|-----------|----------|-------------------|----------------------------|
|Configuration|Product Configuration Rule|ProductConfiguration​Rule|1|User|
|Configuration|Product Configuration Flow|ProductConfiguration​Flow|1|UserFlowIdentifier|
|Configuration|ExpressionSet​ConstraintObj|ExpressionSet​ConstraintObj|1|ExpressionSetId, ReferenceObjectId (Polymorphic)|
|Configuration|Product Configuration Flow Assignment|ProductConfig​FlowAssignment|2|User, ProductId, ProductClassificationId, ProductConfigurationFlow|

