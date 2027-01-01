---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd260b7ce513ce29090c35c2b4d991c45c1bd36788a60e84fc45122d5bf8fab9
title: Set Up Penny Perfect Pricing for Multi-Market (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_ppp_multimarket.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_ppp_multimarket.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63cad1036abfa7447567af011c83a683996999fde1e44f3d98094fa20ccd2c04
description: Configure sales organizations with Penny Perfect Pricing to automatically apply market-specific pricing logic based on the customer and order context.
products:
  - Consumer Goods
release: "264"
---
# Set Up Penny Perfect Pricing for Multi-Market (Enhanced Model)

Configure sales organizations with Penny Perfect Pricing to automatically apply market-specific pricing logic based on the customer and order context.

The Sales Organization is the primary container for multi-market pricing. You can segment master data, including products and pricing conditions, by the Sales Org to ensure isolation between markets. Create a calculation schema determination table to select the sales org for the appropriate market at order time.

1. Follow the steps in [Set Up Multi-Markets with Sales Orgs (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_admin_concept_sales_org.htm&release=264.0.0&type=5 "Use multi-market management in Consumer Goods Cloud (CG Cloud) to filter data, business processes, and configurations within a Salesforce org by market and avoid creating multiple Salesforce orgs for each market. Multi-market management supports a global template approach within an org by setting up sales organizations within a Salesforce org. Multi-market management supports only processes that are based on the CG Cloud Enhanced Model, such as advanced visits, advanced orders, sales folders, and advanced promotions. Multi-market isn’t supported out-of-the-box for retail stores, assessment tasks, action plans, or retail store KPIs.") to create a CG Sales Org for each market.
2. For each market, create pricing logic by following the steps in [Setup for Penny Perfect Pricing](https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_pricing_configuration_steps_new.htm&release=264.0.0&type=5 "A typical flow of pricing configuration for Consumer Goods Cloud involves creating of the key attributes, key types, search strategy, pricing condition template, calculation schema, and schema determination.").
3. Follow the steps in [Create a Calculation Schema Determination](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_calculation_schema_determination_online.htm&release=264.0.0&type=5 "Determine the correct calculation schema for an order by using Calculation Schema Determination, which specifies the valid calculation schema for a unique combination of customer price type and order price type. You can have only one calculation schema determination for a unique combination of order price type and customer price type."). Create schema determination records to direct the pricing engine to the appropriate schema based on the market, customer type, and order type.

#### See Also

- [Understand Penny Perfect Pricing (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_penny_perfect_pricing.htm&release=264.0.0&type=5 "Learn the architecture of Penny Perfect Pricing for Consumer Goods Cloud and how schemas, templates, search strategies, and keys interact to calculate precise order prices.")