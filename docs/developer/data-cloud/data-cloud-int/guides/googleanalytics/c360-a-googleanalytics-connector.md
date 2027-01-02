---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf2c821d5947fc54eb80754a2d9c9a4f367012b3e2624e7ae9b26327cec17600
title: Google Analytics Connector (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/googleanalytics/c360-a-googleanalytics-connector.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-googleanalytics-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 107df6d7f96fbae2e3f52b2e4a5421224b8694a04c7817423b3131cfe5aca0a9
products:
  - Data 360
---
# ![Google Analytics](https://developer.salesforce.com/media/data-cloud-int/icons/GoogleAnalytics.svg '{"class": "image-icon-lg", "title": "Google Analytics Connector"}') Google Analytics Connector (Beta)

Use the Google Analytics connector to ingest data into Data 360.
As more information about Beta connectors is available, documentation is updated accordingly.

## Data Type(s)

- Structured

## Data Direction

The direction of available connection methods.

### Data In

Create a connection for ingesting data from external systems.

Supported connection method(s):

- Batch

## What’s New

**note:** This feature is a Beta Service. A customer may opt to try a Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms.](https://www.salesforce.com/company/legal/agreements/) If you have questions or feedback about this Beta Service, contact the Data 360 Connector team at [datacloud-connectors-beta@salesforce.com.](mailto:datacloud-connectors-beta@salesforce.com)

## Connector Setup

Instructions for adding and configuring your connector.

1. [Create External Credentials for Google Analytics](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-googleanalytics-cred.html)
2. [Set Up a Google Analytics Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-googleanalytics-connection.html)
3. [Create a Google Analytics Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-googleanalytics-data-stream.html)

Use an OAuth provider with **OpenID Connect** as the provider type. For the required Google Cloud Console configuration, external credential setup, and authentication troubleshooting, see [Create External Credentials for Google Analytics](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-googleanalytics-cred.html).

Watch a comprehensive demo of how to configure Google Analytics


[Get the Video Transcript](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/VideoTranscript_GoogleAnalytics.pdf)

## Objects Supported

- [Google Analytics Connector Objects (GoogleAnalytics4 Schema)](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-googleanalytics-objects-googleanalytics4.html)
