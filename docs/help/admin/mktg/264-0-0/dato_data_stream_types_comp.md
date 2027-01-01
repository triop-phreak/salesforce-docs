---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d53062fc89434adac4698f27edb2df7cca9c0529c1e40a59efefc67db58762ee
title: Competitive Data Stream Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_comp.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_comp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abeb6e683206abfe9b8310c65d320934a14b779b16eb5d571dccaa692f5e3fd1
description: The competitive data stream type is suitable for datasets coming from public APIs and competitive analysis tools. This data stream type is designed to fit multiple content worlds, all under the competitive data category. It includes vendor-specific measurements like Facebook page and Twitter likes and generic measurements suitable for multiple cases, such as lifetime likes.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Competitive Data Stream Type

The competitive data stream type is suitable for datasets coming from public APIs and competitive analysis tools. This data stream type is designed to fit multiple content worlds, all under the competitive data category. It includes vendor-specific measurements like Facebook page and Twitter likes and generic measurements suitable for multiple cases, such as lifetime likes.

The competitive data stream type allows you to view your competitors’ data separately from your own data. For example, you’re the marketing manager for a university. Your social data is retrieved from different vendors, including Facebook, and it’s mapped using the social data stream type. Your competitor data is retrieved using public data providers like Facebook Public and it’s mapped using the competitive data stream type. This way, the page likes for other universities aren’t mapped to the same measurements as your university.

Because competitive and social data is retrieved from different vendors, it’s mapped to different data stream types. Creating an identical view of your data and your competitors’ data can be tricky. Retrieve your data from the public and competitive vendors that you’re using. This method makes comparing your data to competitors’ data much easier.

- **[Competitive Data Stream Type Entities](https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_comp_entities.htm&release=264.0.0&type=5)**  
    The competitive data stream type has three entities, with the competitive page entity being the data stream type’s main entity.