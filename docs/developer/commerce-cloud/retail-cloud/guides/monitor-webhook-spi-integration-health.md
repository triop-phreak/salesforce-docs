---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ae52bd11387953951280b851712fe3d5792843d9d5ca8ad964660824635442d
title: Monitoring Webhook and SPI Integration Health in Point of Sale
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/retail-cloud/guides/monitor-webhook-spi-integration-health.md
canonical_url: https://developer.salesforce.com/docs/commerce/retail-cloud/guide/monitor-webhook-spi-integration-health.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 845c81c5e4de3a504150fe89759a3e2813ed10cd096831a8f390cecad9fa88aa
products:
  - Retail
---
# Monitoring Webhook and SPI Integration Health in Point of Sale

Configure a monitoring webhook to track the health and performance of your SPI and webhook integrations in Point of Sale.

This proactive monitoring can help you detect issues early and maintain integration reliability. The webhook sends alerts if:

- An SPI or webhook returns an HTTP 4xx or 5xx status code.
- Response time exceeds a defined latency threshold.

## Known Issues and Restrictions

- Point of Sale doesn’t process multiple monitoring requests simultaneously. If monitoring is enabled for multiple SPIs or webhooks, any failures are added to a queue and handled asynchronously.
- Latency monitoring won't trigger if the POS times out before reaching the defined latency threshold.
- This feature doesn't support order exports configured in CMS through **Store Management** | **Store Settings** | **OMS** | **Export**.

## See Also

- [Point of Sale API, SPI, and Webhook Overview](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/retail-cloud-api-spi-webhook-specs.html)
- [Configure Monitoring for SPIs and Webhooks in Point of Sale CMS](https://developer.salesforce.com/docs/commerce/retail-cloud/guide/spi-webhook-monitoring.html)
