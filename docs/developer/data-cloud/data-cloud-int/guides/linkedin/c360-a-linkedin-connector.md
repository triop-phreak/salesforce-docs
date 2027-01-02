---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b880d6dbc0665aa3c522fa379ba40c273cfc48415a86d37f43b8e7e7c123e02
title: LinkedIn Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/linkedin/c360-a-linkedin-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-linkedin-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f911cde39ddae30f5351aeb359fc712eb4a891c16ab6e36f74838d57ed64e96
products:
  - Data 360
---
# ![LinkedIn](https://developer.salesforce.com/media/data-cloud-int/icons/Linkedin.svg '{"class": "image-icon-lg", "title": "LinkedIn Connector"}') LinkedIn Connector

Use the LinkedIn connector to ingest engagement metadata—including organization page followers, post engagements, and member profiles—into Data 360. Map these objects to the standard data model to unify B2B prospect behavior with customer experience data. With this combined data, you can drive high-intent lead scoring and account-based marketing (ABM) orchestration across your company.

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

1. [Create External Credentials for the Linkedin Connector](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-linkedin-cred.html)
2. [Set Up a LinkedIn Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-linkedin-connection.html)
3. [Create a LinkedIn Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-linkedin-data-stream.html)

## Objects Supported

- [LinkedIn Connector Objects](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-linkedin-objects.html)
