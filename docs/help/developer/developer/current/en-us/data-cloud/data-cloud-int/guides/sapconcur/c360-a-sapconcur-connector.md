---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99432774246fed94234f7b6e96397805a6c0dc05b76b68c449e35c867deb3302
title: SAP Concur Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/sapconcur/c360-a-sapconcur-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-sapconcur-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70d770ff44c2f041151a0fe7f31b512dd614a61042566855f2bb83d2f052c0d0
products:
  - Data 360
---
# ![SAP Concur](https://developer.salesforce.com/media/data-cloud-int/icons/SAPConcur.svg '{"class": "image-icon-lg", "title": "SAP Concur Connector"}') SAP Concur Connector

Use the SAP Concur connector to retrieve expense reports containing data points such as employee travel details and total expenses by cost center. Efficiently manage your expense data, analyze spending trends, and uncover potential cost-saving opportunities for your organization.

**note:** Not available in Government Cloud. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US&type=5).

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
- Zero Copy (Query Federation): Commercial Only

## What’s New

The connector is now GA for batch ingestion and in beta for Zero Copy (Query Federation) Data Federation.

## Connector Setup

Instructions for adding and configuring your connector.

1. [Create External Credentials for the SAP Concur Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-sapconcur-cred.html)
2. [Set Up the SAP Concur Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-sapconcur-connection.html)
3. [Create a SAP Concur Connector Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-sapconcur-data-stream.html)

Watch a comprehensive demo of how to configure SAP Concur.


[Get the Video Transcript](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/VideoTranscript_SAPConcur.pdf)

## Objects Supported

- [SAP Concur Connector Objects](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-sapconcur-objects.html)
