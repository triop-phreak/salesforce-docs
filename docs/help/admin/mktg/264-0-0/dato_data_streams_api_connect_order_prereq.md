---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2e04ee791730a43b62204ac20717c0f30b331ce9c9f87ab7984f7490be77172
title: Prerequisites for Creating an API Data Stream Using the Order Management System Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_order_prereq.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_order_prereq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23dbfdb66412169e16f1cb066fd2aa1b947d9d59d9c81cfc9b72bdba1b89c428
description: To create an API data stream for OMS, you enable using multiple currencies. Then, when products have different currencies, Marketing Cloud Intelligence converts the currency to the currency selected in Intelligence.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Prerequisites for Creating an API Data Stream Using the Order Management System Connector

To create an API data stream for OMS, you enable using multiple currencies. Then, when products have different currencies, Marketing Cloud Intelligence converts the currency to the currency selected in Intelligence.

The user must have Admin permissions in Order Management System (OMS) to authenticate with Marketing Cloud Intelligence.

In Order Management Setup, expand **Company Settings**, and click **Company Information**

![In Order Management Setup, Company Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_api_prereq.png)

Click **Edit** and select **Activate Multiple Currencies**.

![Edit company info, activate multiple currencies](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_multi_currencies.png)

#### See Also

- [Set the Currency and Date Format](https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_customize_currency_set.htm&language=en_US)