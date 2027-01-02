---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 27e0285a882c7e114ea2895504b34232b857a8942c1f249cbce21b07cb2736ec
title: Flare Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/flare/c360-a-flare-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-flare-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 593c687b7388441b8dff3bf6cd3faabb7ec33d0f32f9d6fd9cb8699d64240123
products:
  - Data 360
---
# ![Flare](https://developer.salesforce.com/media/data-cloud-int/icons/uEkFlare.png '{"class": "image-icon-lg", "title": "Flare Connector"}') Flare Connector

Use the Flare connector to include your organization's Flare content to Data 360. This connector pushes content directly from a Flare HTML5 Target with a build action that compresses the output of the project. The ZIP file is uploaded to a Staging Area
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

1. [Prepare Your Flare Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-prepare-your-flare-connection.md)

2. [Set Up a Flare Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-flare-connection.md)

3. [Create a Flare Unstructured Data Lake Object](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-flare-udlo.md)

4. [Flare Connector Limitations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-flare-connector-limitations.md)
