---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d61d774a2f92e922e30fc84d846deeecde64c6e565bce4d608f9297175b07635
title: Custom Connectors for Marketing Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_custom_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_custom_connectors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ad34b8e999b84be32195b9fe7f84787e55cca565ad55b4d09992e4b6de6edd1
description: Marketing Intelligence includes a prebuilt connector library for popular ad platforms and analytics tools. Custom connectors extend this library to ingest data from sources with specific reporting requirements, custom configurations, or fields that aren't available in standard connectors. Configure a custom connector to define exactly what data to extract, including specific dimensions and metrics. Map fields manually to align data with the Marketing Intelligence semantic data model.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Custom Connectors for Marketing Intelligence

Marketing Intelligence includes a prebuilt connector library for popular ad platforms and analytics tools. Custom connectors extend this library to ingest data from sources with specific reporting requirements, custom configurations, or fields that aren't available in standard connectors. Configure a custom connector to define exactly what data to extract, including specific dimensions and metrics. Map fields manually to align data with the Marketing Intelligence semantic data model.

## When to Use a Custom Connector

Use a custom connector in these scenarios.

- Standard connectors don't expose required fields, such as custom events or platform-specific parameters.
- Standard connectors return more data than required, and you want to retrieve specific fields only.

## When Not to Use a Custom Connector

Avoid a custom connector when the standard connector supports the data source and includes the required fields. Use a prebuilt connector instead.

## Available Custom Connectors

Marketing Intelligence offers custom connector options for the following platforms:

- Adobe Analytics Custom
- Google Ads Custom
- Google Analytics Custom
- Meta Ads Custom

When creating a data pipeline, select the **Custom** tab to access these custom configuration options.

- **[Setting Up a Custom Connector](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_pipelines_custom_api_connectors.htm&release=264.0.0&type=5)**  
    Use Marketing Intelligence's prebuilt API connectors to connect to paid media and analytics platforms and automatically generate the data pipelines you need.