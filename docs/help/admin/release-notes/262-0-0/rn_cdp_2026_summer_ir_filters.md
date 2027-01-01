---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4c7105b0477a83bc2ae4e678c422c21f22dcee78f4668f5fafc956ba2e646de
title: Optimize Identity Resolution by Segregating B2B and B2C Data with Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_ir_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_ir_filters.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef715697450f65f38086b54944ae036cd62f3af44199e3e5d4fbe0d736411958
description: Segregate B2B and B2C records within the same data space to run identity resolution on different audience types by using preprocessing data filters. Process smaller sample datasets to safely test, audit, and refine your matching rules before deploying them to full production workloads. Preprocessing filters act as an upstream layer and use conditional logic applied directly to source data model objects to create broad, partition-like environment boundaries. Filtering out unneeded records optimizes credit consumption by ensuring that identity resolution processes only the records that you need.
products:
  - Cross Cloud
release: "262"
---
# Optimize Identity Resolution by Segregating B2B and B2C Data with Filters

Segregate B2B and B2C records within the same data space to run identity resolution on different audience types by using preprocessing data filters. Process smaller sample datasets to safely test, audit, and refine your matching rules before deploying them to full production workloads. Preprocessing filters act as an upstream layer and use conditional logic applied directly to source data model objects to create broad, partition-like environment boundaries. Filtering out unneeded records optimizes credit consumption by ensuring that identity resolution processes only the records that you need.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions.

**When:** This change is available starting in June 2026.

#### See Also

- [_Salesforce Help_: Filter Source Records out of Identity Resolution](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_filter_records.htm&language=en_US)