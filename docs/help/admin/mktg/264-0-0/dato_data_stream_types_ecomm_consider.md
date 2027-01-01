---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94e9001a36cd9fbfd6689734de55a9ab92b7e9d4ea767fd66004968f3cb576ae
title: Ecommerce Data Stream Type Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_ecomm_consider.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_ecomm_consider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96cf32444a5ed27c1b342f22bc54907685e63d3db0726f1abc0e221232eb6828
description: Keep these considerations in mind when using the ecommerce data stream type.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Ecommerce Data Stream Type Considerations

Keep these considerations in mind when using the ecommerce data stream type.

- Because the ecommerce data stream type includes the product data stream type, you no longer need to use the product data stream type.
- Your data from the product data stream type is migrated for you. It’s recommended that you change the mapping of Revenue to either Order Total Revenue or Order Item Revenue to have one revenue field for all future connectors.
- You can connect your ecommerce data with your advertising data using the Campaign Name field at either the order level data or order item level data.
- If your ecommerce data contains a large number of rows, map your data to the product level or category level. You can also use Granular Data Centers to pull in granular data, query it, and then import using TotalConnect.