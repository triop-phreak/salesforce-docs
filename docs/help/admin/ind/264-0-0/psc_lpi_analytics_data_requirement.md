---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d06a0083a0e9c271421720bc046fe6483de91332e02976d4881501aaf44d3537
title: Data Requirements for License, Permit, and Inspections Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_lpi_analytics_data_requirement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_lpi_analytics_data_requirement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 230c3b1b1029eaa3b44ccccc139eb2ba0e50f44bb00b0f2d9ac04e1a534d5256
description: Understand the data that license, permit, and inspections analytics use in Public Sector.
products:
  - Public Sector
release: "264"
---
# Data Requirements for License, Permit, and Inspections Analytics

Understand the data that license, permit, and inspections analytics use in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Your org must have at least one record in any one of these objects.

- Business License Application
- Individual Application
- Public Complaint
- Regulatory Transaction Fee
- Visit

If your org doesn't have at least one record in at least one of these objects, then you'll get an error when you try to create the Analytics for Licensing, Permits, and Inspections app. Follow the instructions in the message to add the required data, and then try to create the app again.