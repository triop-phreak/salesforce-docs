---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c94704e32db43a207fd4a904bcaa792d91c683d6165cf16a79fcd0f930bbc3c
title: Heretto Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/heretto/c360-a-heretto-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-heretto-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ed4125ae26217e9c3c029ec097075aba89c6284a1ec692a42e13198284ce7aa
products:
  - Data 360
---
# ![Heretto](https://developer.salesforce.com/media/data-cloud-int/icons/uEkHeretto.png '{"class": "image-icon-lg", "title": "Heretto Connector"}') Heretto Connector

Use the Heretto connector to connect your organization's Heretto CCMS to Data 360. This connector pushes content directly from a Heretto CCMS and as part of the transformation zips the output into a ZIP file. The ZIP file is uploaded to a Staging Area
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

1. [Prepare Your Heretto Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-your-heretto-connection.md)

2. [Set Up a Heretto Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-heretto-connection.md)

3. [Create a Heretto Unstructured Data Lake Object](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-heretto-udlo.md)

4. [Heretto Connector Limitations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-heretto-connector-limitations.md)
