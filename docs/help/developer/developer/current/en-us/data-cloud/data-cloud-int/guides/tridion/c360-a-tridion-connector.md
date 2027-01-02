---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6cb772a136b37d830ef53fa7448f0dcd098520eabc6cac1ebf2cebe9dcc70cd
title: Tridion Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/tridion/c360-a-tridion-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-tridion-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: daaf37cd1b546912e35079204fdf115a68906cbdc788c41793170e61be72713b
products:
  - Data 360
---
# ![Tridion](https://developer.salesforce.com/media/data-cloud-int/icons/uEkTridion.png '{"class": "image-icon-lg", "title": "Tridion Connector"}') Tridion Connector

Use the Tridion connector to include your organization's Tridion content in Data 360. This connector pushes content directly from a Tridion CCMS and as part of the transformation zips the output into a ZIP file. The ZIP file is uploaded to a Staging Area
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

1. [Prepare Your Tridion Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-your-tridion-connection.md)

2. [Set Up a Tridion Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-tridion-connection.md)

3. [Create a Tridion Unstructured Data Lake Object](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-tridion-udlo.md)

4. [Tridion Connector Limitations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-tridion-connector-limitations.md)
