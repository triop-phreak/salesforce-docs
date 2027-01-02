---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 153ee02f2baf2527fecfe92e21cae3613ec7f4956f315b0bb0bae53adef34142
title: IXIA CCMS Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/ixia-ccms/c360-a-ixia-ccms-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-ixia-ccms-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16d3778d10c0e92e1c002bd5e99d18670513e30964188a2449ab47401d681983
products:
  - Data 360
---
# ![IXIA CCMS](https://developer.salesforce.com/media/data-cloud-int/icons/uEkIxia.png '{"class": "image-icon-lg", "title": "IXIA CCMS Connector"}') IXIA CCMS Connector

Use the IXIA CCMS connector to include your organization's IXIA CCMS content in Data 360. This connector pushes content directly from a IXIA CCMS and as part of the transformation zips the output into a ZIP file. The ZIP file is uploaded to a Staging Area
and extracted before sending to Data 360 via the Staging Area. After Data 360 receives the content, Agentforce agents use it to drive accurate answers to your users' questions.

**note:** It's your obligation to make sure that you have the rights to the data collected with this feature. Salesforce disclaims all liability with respect to such data collected.

## Data Types

- Unstructured

## Data Direction

The direction of available connection methods.

### Data In

Create a connection for importing data from external systems.

Supported connection methods:

- Push

## What's New

This connector is now Generally Available.

## Government Cloud Compliance 

- Commercial Only

## Connector Setup 

Instructions for adding and configuring your connector.

1. [Prepare Your IXIA CCMS Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-your-ixia-ccms-connection.md)

2. [Set Up an IXIA CCMS Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-ixia-ccms-connection.md)

3. [Create an IXIA CCMS Unstructured Data Lake Object](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-ixia-ccms-udlo.md)

4. [IXIA CCMS Connector Limitations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-ixia-ccms-connector-limitations.md)
