---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e359151ba5308bc99d3b9c15af8d5ceccccb66c888a4d3ff58d131c54b3f3e32
title: Source, Object Name, and Object API Name
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_source_object_name_and_object_api_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_source_object_name_and_object_api_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90098c1c293e5c22099a16f758b1af0220944ee0c413fa331fc20d097a09af85
description: When ingesting a data set into Data 360, name the data set source.
products:
  - Data 360
release: "264"
---
# Source, Object Name, and Object API Name

When ingesting a data set into Data 360, name the data set source.

The source corresponds to the technology-based tool that marketers use to execute marketing activities. These tools can include traditional software, social media tools, CRM, ecommerce, measurement, insight, customer service, SEO, and analytics. You can reuse a source definition as appropriate for each data set that you import.

You’re also prompted to name the object and the associated object API. This is similar to naming the data set associated with that source. In Data 360, this pair is referred to as the data lake object (DLO).

Object names must be unique and adhere to these guidelines:

- They can only contain underscores and alphanumeric characters.
- They must begin with a letter.
- They can't include spaces, end with an underscore, or contain two consecutive underscores.

For example, an ecommerce tool has two data sets: one contains order headers and the other order details. You can use the same source name across both data sets, but each object name and API name must be unique.

![An example image showing two differently named Object Name fields with the same Source field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/SourceDetailsExample.png)