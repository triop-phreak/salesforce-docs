---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 243d574da5ed524cbc8414cd512172dca1d5f081d7ad19422d87b398692a122e
title: HubSpot Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/hubspot/c360-a-hubspot-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-hubspot-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a02bd1257be3bdcb2236403c1a57d411a171da04d1dd87a488e556d943900ba8
products:
  - Data 360
---
# ![HubSpot](https://developer.salesforce.com/media/data-cloud-int/icons/hubspot.svg '{"class": "image-icon-lg", "title": "HubSpot Connector"}') HubSpot Connector (Beta)

Use the HubSpot connector to ingest data into Data 360.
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

1. [Create External Credentials for the HubSpot Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-hubspot-cred.html)
2. [Set Up a HubSpot Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-hubspot-connection.html)
3. [Create a HubSpot Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-hubspot-data-stream.html)

## Objects Supported

- [HubSpot Connector Objects (hubspot Schema)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-hubspot-objects-hubspot.html)
- [HubSpot Connector Objects (hubspotv3 Schema)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-hubspot-objects-hubspotv3.html)
- [HubSpot Connector Objects (hubspotv4 Schema)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-hubspot-objects-hubspotv4.html)
