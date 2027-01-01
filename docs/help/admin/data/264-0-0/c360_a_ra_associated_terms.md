---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0bf35d42da26be5ba2441b2de02ff58dff027462e8fa798645008f17d0a78803
title: Associated Terms for Related Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ra_associated_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ra_associated_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 757ac85741b7b8c008a1ef2cc90e0ed35de004beabfeb44dd7e4096efdb783ea
description: Review the terms used in these examples.
products:
  - Data 360
release: "264"
---
# Associated Terms for Related Attributes

Review the terms used in these examples.

- Activation: The process that publishes a segment to an activation platform (target).
- Activation Membership: The grouping of fields from different data model objects (DMOs) to include in an activation.
- Activation Target: The location where a segment’s data is being sent during the activation process, such as an advertising platform or Marketing Cloud Engagement.
- Attribute: Information or data found in an object, for example, in a data model object (DMO). Data 360 has two types of attributes in segmentation.
    - Direct attribute (1:1)—The attribute has only one value for the user in the DMO, for example, postal code or first name.
    - Related attribute (1:N)—The attribute can have many values per attribute for a specific user, for example, purchases or email events.
- Data Extension: A table that stores data in Marketing Cloud Engagement. You can use data extensions for data storage or for sending messages to customers.
- Data Model Object (DMO): A grouping of data made up of attributes that are created from data streams, insights, and other sources.
- Filter: The process of reducing or narrowing the results. Filtering is possible within segmentation and activation.
- Guided Template Language (GTL): A Marketing Cloud Engagement programmatic language that takes data from specified data sources and applies it within templates used to render the content. GTL supports templates from Mustache.js or Handlebars.js, and it can access JSON data stored in data extensions within Engagement.
- JavaScript Object Notation (JSON): JSON is a standard text-based format for representing structured data based on JavaScript syntax. It’s used to send related attribute data from Data 360 to Engagement.
- Operator: A directional phrase used to specify how the filter criteria relates to each other. The operator in a filter is like the verb in a sentence, for example, equals, greater than, or contains.
- Segment: A data grouping that shares some set of characteristics, for example, customers who have the same birthday.
- Short Message Service (SMS): Text-only messages with a maximum character length of 160.