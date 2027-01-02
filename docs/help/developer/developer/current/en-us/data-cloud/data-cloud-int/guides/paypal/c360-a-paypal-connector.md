---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59950ab2df3d1394409a54c4776344549b756f00b176ab5cab3c52f5b523c55c
title: PayPal Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/paypal/c360-a-paypal-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-paypal-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 784763179aeb64a922dc100a22cd579d04648b4e8903b28cdf0a5075f03641be
products:
  - Data 360
---
# ![PayPal](https://developer.salesforce.com/media/data-cloud-int/icons/PayPal.svg '{"class": "image-icon-lg", "title": "PayPal Connector"}') PayPal Connector (Beta)

Use the PayPal connector to ingest data into Data 360.
As more information about Beta connectors is available, documentation is updated accordingly.

## Data Type(s)

- Structured

## Data Direction

The direction of available connection methods.

### Data In

Create a connection for ingesting data from external systems.

Supported connection method(s):

- Batch

- Zero Copy (Query Federation)

## Government Cloud Compliance

- Batch: [FedRAMP High and DoD IL4/5](https://help.salesforce.com/s/articleView?id=ind.government_cloud_compliance.htm&type=5)
- Zero Copy (Query Federation): [FedRAMP High Only](https://help.salesforce.com/s/articleView?id=ind.government_cloud_compliance.htm&type=5)

## What’s New

The connector is beta for batch ingestion and beta for Zero Copy (Query Federation) Data Federation.

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Connector Setup

Instructions for adding and configuring your connector.

1. [Create External Credentials for PayPal](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-paypal-cred.html)
2. [Set Up a PayPal Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-paypal-connection.html)
3. [Create a PayPal Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-paypal-data-stream.html)

## Objects Supported

- [PayPal Connector Objects (REST Schema)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-paypal-objects-rest.html)
- [PayPal Connector Objects (SOAP Schema)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-paypal-objects-soap.html)
