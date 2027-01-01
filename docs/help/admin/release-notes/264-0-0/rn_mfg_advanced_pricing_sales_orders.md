---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 540cf2f95d66dc03ca2c51ee659a2f7e0447138da4562f76c8afb1cd62898acd
title: Simplify Manufacturing Sales Order Pricing with Advanced Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mfg_advanced_pricing_sales_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_advanced_pricing_sales_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae5ee15a5cbbf6872f2ab0c87014c2ef06f44f3e3c8d7dc18fd45c726c0f6c6e
description: Calculate precise prices directly on manufacturing sales orders using enterprise-grade pricing capabilities. Configure the pricing engine to mirror your ERP system's logic, supporting over 35 pricing calculation types, including customer hierarchies, volume discounts, promotions, and surcharges, to eliminate manual calculations and ensure invoice consistency.
products:
  - Cross Cloud
release: "264"
---
# Simplify Manufacturing Sales Order Pricing with Advanced Calculations

Calculate precise prices directly on manufacturing sales orders using enterprise-grade pricing capabilities. Configure the pricing engine to mirror your ERP system's logic, supporting over 35 pricing calculation types, including customer hierarchies, volume discounts, promotions, and surcharges, to eliminate manual calculations and ensure invoice consistency.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Agentforce Manufacturing.

**Who:** To set up and use pricing, users need the Advanced Pricing for Manufacturing, BRERuntimeAddOn, BREDesignerAddOn, Salesforce Pricing Admin, Salesforce Pricing Design Time User, Salesforce Pricing Manager, Salesforce Pricing Run Time User, Context Service, Data Processing Engine, and supporting licenses.

**How:** In Setup, turn on **Advanced Pricing for Manufacturing**, enable Context Definitions, and configure Salesforce Pricing. Load your ERP pricing data, then add the Pricing Details component to Order record pages so users can view the full pricing calculation for each transaction.

For more details, see [Calculate Advanced Pricing for Sales Orders](https://help.salesforce.com/s/articleView?id=xcloud.ppp_parent.htm&type=5&language=en_US)