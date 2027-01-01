---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81b9a10422423a9cd84b1dc0e938665547c582e848be1e09d5cbcfc61026b2c1
title: Custom Classifications in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_harmonize_custom.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_custom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be5a81ec326543eed2b69943771b83101f6e5ab25d86553564ba66b0d5c6def6
description: Custom classifications are cross channel entities that are present in all data streams. They allow you to link data streams together via an entity.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Custom Classifications in Marketing Cloud Intelligence

Custom classifications are cross channel entities that are present in all data streams. They allow you to link data streams together via an entity.

Custom classifications are attributes of the main entity in each data stream type. For example, in the Ads data stream type, ‘Custom Classification 1’ is an attribute of ‘Media Buy,’ whereas in the Social Object data stream type it’s an attribute of ‘Social Element’.

Custom classifications aren’t tied to a data stream, thus deleting the data stream doesn’t delete dimensional values already uploaded by that data stream. The dimensional values are present in your workspace, but aren’t connected to any measurement, and don’t affect your data or workspace row usage. If you need to delete dimensions that are related to custom classifications, you must manually remove them via the Dimension Explorer.

- **[Custom Classification Use Cases](https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_custom_use_case.htm&release=264.0.0&type=5)**  
    Use this example to see how custom classifications are used to connect data from different data streams.