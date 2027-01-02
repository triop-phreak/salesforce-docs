---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02d56d72f35cdefbd17f1cb89d82efdb411a0ca180836eb7dd7d13664852bd34
title: Amazon S3 Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/awss3/c360-a-awss3-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b950d3effc4c9315f6913d0bc6c38bd013b2a90f7675f5190b4b894b2c87d35b
products:
  - Data 360
---
# ![Amazon S3](https://developer.salesforce.com/media/data-cloud-int/icons/AwsS3.svg '{"class": "image-icon-lg", "title": "Amazon S3 Connector"}') Amazon S3 Connector

You can retrieve customer, user-defined, or unstructured data objects from an AWS S3 bucket with Amazon S3 Storage Connector. Data 360 reads from your S3 bucket and automatically retrieves future data sets from the directory according to the defined schedule. For unstructured data, records are imported by way of file notifications.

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

1. [Set Up an Amazon S3 Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-awss3-connection.html)
2. [Create an Amazon S3 Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-awss3-data-stream.html)
3. [Troubleshoot SSE-KMS with VPC Endpoint Errors](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-awss3-bucket-policies-troubleshooting.html)
