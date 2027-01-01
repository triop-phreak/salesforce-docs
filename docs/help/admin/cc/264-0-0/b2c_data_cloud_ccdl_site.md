---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: baede5db3c1c5fe14ae009d3d23c6260468363470d226cac563bce1d96edc501
title: ccdl_site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_cloud_ccdl_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_ccdl_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d75e44dfe98fc4f4c4676964495e66bd057fc31c091384e3616a945986885ee
description: Contains site configuration and settings. Each record represents a B2C Commerce storefront site with its currency, locale, catalog, and customer list assignments.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# ccdl\_site

Contains site configuration and settings. Each record represents a B2C Commerce storefront site with its currency, locale, catalog, and customer list assignments.

Default refresh frequency: **Hourly**.

Primary Key: siteName.

## Column Reference

  
| Column Name | Data Type | Description |
| --- | --- | --- |
| baseCurrency | String | Base currency code for the site |
| catalogId | String | Associated product catalog identifier |
| customerListId | String | Associated customer list identifier |
| defaultLocale | String | Default locale setting (for example, "en\_US") |
| siteCurrency | String | Display currency code for the site |
| siteName | String | Unique site identifier |