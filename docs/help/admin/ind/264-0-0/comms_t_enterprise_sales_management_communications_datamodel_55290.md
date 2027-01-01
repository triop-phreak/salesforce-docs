---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2b3bce635354e3395eb1a0a22e3c0987262c5e6886a307c46174a98d9a65837
title: Enterprise Sales Management Communications Data Model (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_enterprise_sales_management_communications_datamodel_55290.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_enterprise_sales_management_communications_datamodel_55290.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25ad428f8d6811eba8d5128ba25bbf2b45f2491b6a839603a341207fe67b0fca
description: Enterprise Sales Management uses the Salesforce Industries Communications data model to support B2B telecom sales features.
products:
  - Communications
release: "264"
---
# Enterprise Sales Management Communications Data Model (Managed Package)

Enterprise Sales Management uses the Salesforce Industries Communications data model to support B2B telecom sales features.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

## Enterprise Quote Model

A single enterprise quote supports many line items. Its Quote object uses the Working Cart record type to configure, validate, and price line items. When you work with quote members and configure offers, subsets of line items are copied to the working cart, where they are modified, validated, priced, and then copied back to the enterprise quote's line items.

![A diagram of the most important objects involved in the enterprise sales quote workflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/b2b__quoting__data__model.png)

## Enterprise Sales Management Objects

Enterprise Sales Management uses the following objects:

- [Account](https://help.salesforce.com/s/articleView?id=sf.accounts.htm&language=en_US): The following record types support the customer account hierarchy:
    
    - [Business Account](https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_accounts_667065.htm&language=en_US): This record type is used for the root customer account. Secondary accounts under the business account represent your customer's account hierarchy and manage billing, service accounts, aggregation, and assets.
    - Billing Account: Used for billing details for a set of B2B services under the customer's parent business account
    - Service Account: Any Contact  to whom you deliver a product or services service (Asset) and is identified through a User Account
- [Asset](https://help.salesforce.com/s/articleView?id=sf.assets_def.htm&language=en_US): Stores details about the product or service owned by the account to be used throughout the asset-based ordering lifecycle
- [Opportunity](https://help.salesforce.com/s/articleView?id=sf.opportunities.htm&language=en_US): An enterprise sales opportunity for the customer account that can have multiple enterprise quotes
- [Order](https://help.salesforce.com/s/articleView?id=sf.order_overview.htm&type=0&language=en_US&release=208.6): The following Order object record types support Enterprise Sales Management features:
    
    - Enterprise Order: Supports large-transaction orders
    - Primary Order: Supports large multi-site and multi-subscriber orders broken into a collection of sub-orders
    - Sub Order: Supports sub-order that are part of a large primary order used for a single location, subscriber, or set of line items that are not associated with any quote member
- Premises: Stores details about the locations where services are provided, which can be derived from bulk uploads to an enterprise quote or subsequent edits
- Price Book Entry: A product, its price, and its currency as listed in a price book, which represents the products that your company offers
- [Quote](https://help.salesforce.com/s/articleView?id=sf.quotes_overview.htm&type=0&language=en_US&release=208.6): The following Quote object record types support Enterprise Sales Management features:
    
    - Enterprise Quote: Supports large-transaction quotes
    - Group Cart: Holds the configured offers to be applied to members or groups
    - Working Cart: A temporary cart that enables you to configure, validate, and price offers, which are then copied back to the enterprise quote's line items
- Quote Group: Stores collections of quote members (locations or subscribers). You can create quote groups and apply specific offer configurations to them, which are validated and priced together
- Quote Line Item: Stores individual products and services for an enterprise quote
- Quote Member: Stores details about locations or subscribers, which can be derived from bulk uploads to an enterprise quote. You can assign specific offer configurations to individual quote members.
- Quote Product Relationship: Stores the relationship between a quote and the products associated with it.

## Related Information

- [Communications Data Model](https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_vlocity_communications_data_model_666929.htm&type=5&language=en_US)
- [Accounts in Communications, Media and Energy](https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_accounts_667065.htm&language=en_US)
- [Enterprise Quoting ERD](https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_enterprise_quoting_erd_666974.htm&language=en_US)