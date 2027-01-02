---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e2002a534c7870d13fa7edc9f40d5c4935112e0e0a21a530efa2031046e2cbc
title: Google Cloud Storage Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/gcs/c360-a-gcs-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11904e0afdb7b94aba0f62c1b1ace5b292d57854b1daa764929023ce35f29b7d
products:
  - Data 360
---
# ![Google Cloud Storage](https://developer.salesforce.com/media/data-cloud-int/icons/GCS.svg '{"class": "image-icon-lg", "title": "Google Cloud Storage Connector"}') Google Cloud Storage Connector

Google Cloud Storage (GCS) is an online file-based storage web service for storing and accessing data on Google Cloud Platform infrastructure. Data 360 reads from your GCS bucket and periodically performs an automated data transfer of active objects to a Data 360-owned staging environment for data consumption. Data records are then imported into Data 360 by way of the staging environment according to the data stream’s specifications or by file notifications for unstructured data.

## Data Type(s)

- Structured
- Unstructured

## Data Direction

The direction of available connection methods.

### Bidirectional

The direction of data flow in and out of Data 360.

Supported connection method(s):

- Batch

## Government Cloud Compliance

- [FedRAMP High and DoD IL4/5](https://help.salesforce.com/s/articleView?id=ind.government_cloud_compliance.htm&type=5)

## What’s New

This connector is now GA.

## Connector Setup

Instructions for adding and configuring your connector.

1. [Prepare Your Google Cloud Storage Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-prerequisites.html)
2. [Set Up a Google Cloud Storage Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-gcs-connection.html)
3. [Create a Google Cloud Storage Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-data-streams.html)
4. [Google Cloud Storage Connector Limitations](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-connector-limitations.html)
