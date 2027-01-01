---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2307598e06b33de84f020ed96cc7972baffddc7e6a2c4f8b3ad2003919723574
title: Currency in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_currency.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_currency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 931ecffecc8ae8e3c91f46ed83c6902087e36c9b0baab2d790105fb5c1515f70
description: Use currency fields in Tableau Semantics to convert values into the corporate currency based on the settings in the semantic model. A currency field is a specific field type that is automatically associated with a Currency ISO Code field. You can convert data from one currency to the corporate currency when analyzing dashboards, building semantic models, or creating calculated fields. You can also create calculated fields based on currency measures, sort by currency fields, and ensure values are displayed in the corporate currency for global audiences.
products:
  - Data 360
release: "264"
---
# Currency in Tableau Semantics

Use currency fields in Tableau Semantics to convert values into the corporate currency based on the settings in the semantic model. A currency field is a specific field type that is automatically associated with a Currency ISO Code field. You can convert data from one currency to the corporate currency when analyzing dashboards, building semantic models, or creating calculated fields. You can also create calculated fields based on currency measures, sort by currency fields, and ensure values are displayed in the corporate currency for global audiences.

For example, if you’re a data analyst, set fields to the Currency type to automatically convert values into the corporate currency. As a business user, you can view dashboards in the default corporate currency without needing to manually adjust for local currencies.

- **[Create a Semantic Model with a Currency Field](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_currency_field_in_model.htm&release=264.0.0&type=5)**  
    Create a semantic model with a currency field to convert the values into the corporate currency. To preserve the original value of the measure before conversion, clone the Currency field as a Number data type field.
- **[Change the Data Type of a Field to Currency](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_currency_change_type.htm&release=264.0.0&type=5)**  
    Change a numeric field, such as a measure, to a currency field. For example, you need to report account revenues in multiple currencies to accommodate international operations, but the account revenue is stored in a Number field. To get accurate reporting and enable conversions between currencies, you must use a currency field that’s linked to a Currency ISO Code field.