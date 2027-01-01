---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4059bf564fc109804327955e006e86bb7960134848a64a8bc8ee1b7559a2a278
title: Activate Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_email_d360_activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_d360_activation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e996da105cf8b3266b5c277f0bbd271968c0d7bfd8b89a935093e2056c35874e
description: Marketers tend to use many platforms and apps to get their jobs done. Data activation pushes segment data to other operational platforms so that you can work with your unified data in the other tools that you already use. Common use cases for data activation include outbound messaging, inbound personalization, paid media, and reporting.
products:
  - Marketing
release: "264"
---
# Activate Data

Marketers tend to use many platforms and apps to get their jobs done. Data activation pushes segment data to other operational platforms so that you can work with your unified data in the other tools that you already use. Common use cases for data activation include outbound messaging, inbound personalization, paid media, and reporting.

## How Activation Works

Activation requires a connection that comprises three parts: an audience segment, a destination, and related metadata. The output type varies, depending on where you plan to use the data.

In Data 360, an activation target represents the destination, such as a Salesforce Marketing app, Google Ads, or an external data warehouse.

Some scenarios within the Salesforce ecosystem don't require an activation target. For example, if you use Data 360 segments with Marketing Cloud Next, the connection is already configured, and you don't need to manually create a target. However, to use a Data 360 segment with a data extension in Marketing Cloud Engagement, you must create an activation target.

For an overview of activation types, see [Activation for Data 360 Segments](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_for_a_segment.htm&type=5&language=en_US).

- [Understanding Segmentation in Marketing Cloud Next](https://help.salesforce.com/s/articleView?language=en_US&id=mktg.mktg_audiences_segmentation.htm&type=5)
- [Build Segments and Analytics for Marketing Cloud Account Engagement+](https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_use_cases.htm&type=5&language=en_US)
- [Create a Marketing Cloud Engagement Activation Target](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_create_marketing_cloud_activation_target.htm&type=5)

## Creating Activations

When you create an activation, you follow a few high-level steps. The specific work that you do varies by connection type and use case, but this list gives an idea of the tasks ahead.

- Connect the target location
- Identify the audience
- Map the appropriate fields
- Set a publishing schedule
- Activate the connected data for your use case

## Activation Examples

Here are a few ways to activate Data 360 data with the tools that you're already using.

- Salesforce apps: Push a Data 360 segment and profile data to Marketing Cloud Next, Commerce Cloud, or Service Cloud to power automated, cross-channel messaging and experiences.
- Advertising platforms: Send a targeted Data 360 segment to Google Ads or Meta Ads to reach customers where they are.
- Web and app personalization: Activate Data 360 segment data in Marketing Cloud Personalization or B2C Commerce to dynamically tailor inbound customer journeys.
- Cloud storage and business intelligence tools: Export a Data 360 segment to Amazon S3 or Snowflake, so that you can route that enriched data to data science teams and tools.