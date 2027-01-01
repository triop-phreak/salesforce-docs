---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e380e13b5fe22fbdad104d861b3acfc3b206c45508bf9d418b650285c2c2a5df
title: Control Currency Handling for Data Processing Engine Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_dpe_currency_conversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dpe_currency_conversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5362d89f82799691a778f6475ebf8dc858c1f98776b07e91860c7ea5070ab88b
description: Choose how Data Processing Engine (DPE) handles currency fields with multiple currencies for definitions that run on CRM Analytics or Data 360. Convert all currency values to a single currency for consistent calculations or keep each amount in its original currency to apply custom conversion logic. Previously, the two DPE runtimes handled currency differently. The CRM Analytics runtime converted currency fields to the integration user's currency, and the Data 360 runtime kept currency fields in their original currency with no way to select a target currency. This currency setting is available only in orgs with multiple currencies enabled.
products:
  - Cross Cloud
release: "264"
---
# Control Currency Handling for Data Processing Engine Definitions

Choose how Data Processing Engine (DPE) handles currency fields with multiple currencies for definitions that run on CRM Analytics or Data 360. Convert all currency values to a single currency for consistent calculations or keep each amount in its original currency to apply custom conversion logic. Previously, the two DPE runtimes handled currency differently. The CRM Analytics runtime converted currency fields to the integration user's currency, and the Data 360 runtime kept currency fields in their original currency with no way to select a target currency. This currency setting is available only in orgs with multiple currencies enabled.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions where Data Processing Engine is available.

**How:** In the Data Processing Engine builder toolbox, go to Set Up and turn on **Currency Conversion**.

#### See Also

- [_Salesforce Help_: Control Currency Conversion in Definitions](https://help.salesforce.com/s/articleView?id=ind.dpe_currency_conversion_working.htm&language=en_US)