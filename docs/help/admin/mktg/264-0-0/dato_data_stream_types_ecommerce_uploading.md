---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b31621a8079fd7aeabd73abde33b8f74bd6e3ef9629ea0fb3f9c6a00a8edd761
title: Uploading New Data into an Ecommerce Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_ecommerce_uploading.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_ecommerce_uploading.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6de2a9f97e1a9fbfba45f09ca1e0296e9d39e21ed1e2ef52599ce5627e6d7d87
description: What happens to ecommerce data after it’s been uploaded to Marketing Cloud Intelligence and new data is retrieved? When is the data stream performing an upsert as opposed to a replace? The ecommerce data stream type acts differently from other data stream types.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Uploading New Data into an Ecommerce Data Stream

What happens to ecommerce data after it’s been uploaded to Marketing Cloud Intelligence and new data is retrieved? When is the data stream performing an upsert as opposed to a replace? The ecommerce data stream type acts differently from other data stream types.

The ecommerce data stream type pulls all of its data based on three entities: product, order, and order item (which represents a product in a specific order). When new data is loaded, there are two types of data.

Data containing the order key

The order key is from the data stream. If the status, revenue, or any other dimension or metric was updated, Marketing Cloud Intelligence recognizes that the order already exists and overrides the revenue and other properties based on the order key. For example, if an order updates the status from created to shipped, the status updates according to the update date. The created date is saved as a different property.

Data not containing the order key

This data is updated daily or on a regular basis but doesn’t have a specific order key, such as product sales per day. The data model creates an order key behind the scenes according to the data stream and the date and time of data retrieval. If data is updated on the same day, then the same order key is generated according to the data and the data stream’s ID and all the data is replaced accordingly.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Because this behavior is dependent on the data being loaded, the Upsert and Replace options in the advanced settings aren’t relevant for the ecommerce data stream type.