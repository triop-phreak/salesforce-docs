---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd88b23c617331be2fe19e000f8f9d906380ea0e2aba01d8da48447391c9863c
title: Filter Testing IP Addresses from Reports and Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_8_cidr_ip_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_8_cidr_ip_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d94797c818d9b5fa92f7c175bdbdd7f30aec03a1e8d1f2cdbc8b1958b0c27e41
description: Internal performance and load testing tools can contaminate the data you see in Reports and Dashboards, making it difficult to distinguish between generated traffic and actual customer behavior. You can now specify IP address ranges to filter out traffic from your internal testing tools, ensuring your analytics reflect genuine customer interactions.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Filter Testing IP Addresses from Reports and Dashboards

Internal performance and load testing tools can contaminate the data you see in Reports and Dashboards, making it difficult to distinguish between generated traffic and actual customer behavior. You can now specify IP address ranges to filter out traffic from your internal testing tools, ensuring your analytics reflect genuine customer interactions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note IP filtering applies only to future data collected after the IP ranges are configured. Previously collected data is not affected.

**Where:** This change applies to B2C Commerce.

**How:** In Business Manager, click App Launcher, and then select **Merchant Tools** | **Site** | **Site Preferences** | **Intelligence Platform**.

#### See Also

- [Configure Commerce Intelligence Preferences for IP Filtering](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_cidr_ip_filters.htm&type=5&language=en_US)