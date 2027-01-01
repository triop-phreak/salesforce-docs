---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa0eaea1d2e412ada720fc6630b62cf567dafd89178ce68b57c519ac1a07730b
title: Configure Tax and Fiscalization Service Monitoring for Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_configure_http_monitoring_tax_fiscal.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_configure_http_monitoring_tax_fiscal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 480af5f0530aa6c4b3f016e4c837d381f3305c15b3115fab28f66adc990b8743
description: Identify integration issues that could impact checkout by monitoring tax and fiscalization services. When errors or high latency occur, the POS app sends monitoring events to your system.
products:
  - Commerce
release: "264"
---
# Configure Tax and Fiscalization Service Monitoring for Point of Sale

Identify integration issues that could impact checkout by monitoring tax and fiscalization services. When errors or high latency occur, the POS app sends monitoring events to your system.

Before you begin, configure the Monitoring Event webhook. See [Webhook Monitoring Event Webhook](https://developer.salesforce.com/docs/commerce/retail-cloud/references/webhook-monitoring-event-webhook?meta=Summary).

1. In CMS, go to **Store Management** | **Store Settings** | **Monitoring**.
2. In the External System Monitoring section, click **Edit**.
3. Click **Add Monitor**.
4. Select the service to monitor: **Tax Service** or **Fiscalization Service**.
5. Enter the latency threshold in milliseconds. The default is 5000.
6. Save your changes.

![External System Monitoring configuration screen showing tax and fiscalization service monitor settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_tax_fiscal_monitor.png)

#### See Also

- [Salesforce Help: Fiscalization in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_support_fiscalization.htm&language=en_US)
- [Salesforce Help: Tax Integrations](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax.htm&language=en_US)