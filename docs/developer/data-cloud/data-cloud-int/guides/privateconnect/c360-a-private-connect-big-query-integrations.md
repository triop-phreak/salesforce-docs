---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 011ef780dea2c95a716a226389d11277ec007ee6cd3b43d139ba05bf3a1f0c14
title: Google BigQuery Private Connect Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/privateconnect/c360-a-private-connect-big-query-integrations.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-private-connect-big-query-integrations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aa5d811e931f1059cb8bb52e01634b05a30848c337a5c3e261073f1f596e0ea
products:
  - Data 360
---
# ![Google](https://developer.salesforce.com/media/data-cloud-int/icons/BIGQUERY.svg '{"class": "image-icon-lg", "title": "Google BigQuery Integrations"}') Google BigQuery Private Connect Integration

Connect your Data 360 tenant to Google BigQuery by using a Salesforce-managed private network connection with Private Connect Multicloud for Data 360. Salesforce provisions and maintains the cross-cloud private connection between Data 360 on AWS and BigQuery on Google Cloud.

## Data Type(s)

- Structured

## Data Direction

The direction of available connection methods.

### Data In

Create a connection for ingesting data from external systems.

Supported connection method(s):

- Private Connect

## Government Cloud Compliance 

Commercial Only

## Release Status

Private Connect is GA.

## Integration Setup

Create a Google BigQuery Private Network Route before creating a Google BigQuery Federation connection. You can't change an existing connection to a Private Network Route.

1. Create an [Add a Private Network Route for BigQuery on Google Cloud](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-add-a-private-network-route-for-bigquery-google-cloud.md).
1. After the route status is **Ready**, [set up a Google BigQuery Data Federation connection](https://developer.salesforce.com/docs/data/data-cloud-int/bigquery/c360-a-set-up-bigquery-connection.md).
   When you configure the connection, select **Use Private Network Route** and choose the route that you created.
1. [Create a Google BigQuery Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/bigquery/c360-a-create-bigquery-data-stream.md).