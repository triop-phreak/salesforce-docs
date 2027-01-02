---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2891a177b0cf08bce07ab7a17c5723b081dea1c9fcab3a12e1f88654e637a2da
title: Transaction Management Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-transaction-management-objects.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-transaction-management-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19a1efeb26860bbc75509309f12425610e402d6d18b3641594d45cbfc5fd2b69
products:
  - Revenue Cloud
---

# Transaction Management Objects

This table provides the deployment sequence, object types, and API names for Transaction Management objects in Revenue Management.

|Object Use Type|Object Name|Object API|Deployment Sequence|Lookup Fields (Foreign Keys)|
|---------------|-----------|----------|-------------------|----------------------------|
|Metadata|App Usage Assignment|AppUsageAssignment|1|Order, Quote, Contract, Asset|
|Metadata|Sales Transaction Type|SalesTransactionType|1|PricingProcedure|
|Metadata|Quote Template Rich Text Data|QuoteTemplateRichTextData|1|None|
|Metadata|Transaction Processing Type|TransactionProcessingType|1|None|

**See Also**  


-   [*Revenue Cloud Developer Guide*: Transaction Management Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/quote_and_order_capture_standard_objects.htm)
-   [Explore the Revenue Cloud Data Model](https://help.salesforce.com/s/articleView?id=ind.data_model_overview.htm)

