---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fd7ccc39bfab91c961b0862c78870d24ca02b25851bd745448e30736a6363d6
title: Amazon Redshift Private Connect Integration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/privateconnect/c360-a-private-connect-redshift-integrations.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-private-connect-redshift-integrations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0181aad95e361732da14a2acc89ad20e62361375f3ab7f88da0eb218f5010c2
products:
  - Data 360
---
# ![Amazon Redshift](https://developer.salesforce.com/media/data-cloud-int/icons/REDSHIFT.svg '{"class": "image-icon-lg", "title": "Amazon Redshift Private Connect Integration"}') Amazon Redshift Private Connect Integration

Use Private Connect to create a dedicated network connection between Data 360 and Amazon Redshift. A private network route supports Amazon Redshift federation connections without sending traffic over the public internet.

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

Private Connect is GA 

## Integration Setup

Instructions for creating a Private Network Route. Once complete, you need to create a Federated File or Query Connection. 

1. Create a [Private Network Route for Amazon Redshift](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-pnr-redshift.md).