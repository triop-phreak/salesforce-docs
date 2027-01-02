---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 755746f77a6b11c2324b9a930bcc824a627f135efdfc7bac46bfbcdab1167707
title: Amazon MSK Private Connect Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/privateconnect/c360-a-private-connect-amazon-msk-integrations.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-private-connect-amazon-msk-integrations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e83f325b6e6bcd9aca77d9298dd1488ba8c6ee1a7340ac21b376de979d88da24
products:
  - Data 360
---
# ![Amazon MSK](https://developer.salesforce.com/media/data-cloud-int/icons/AmazonKafka.svg '{"class": "image-icon-lg", "title": "Amazon MSK Private Connect Integration"}') Amazon MSK Private Connect Integration


Use Private Connect to create a dedicated network connection between Data 360 and Amazon MSK. A private network route supports Amazon MSK federation connections without sending traffic over the public internet.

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

Instructions for creating a Private Network Route. Once complete, you need to create a Federated File or Query Connection.

1. Create a [Private Network Route for Amazon MSK](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-private-connect-add-pnr-amazon-msk.md).
