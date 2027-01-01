---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d11e8035e8148a6616974a80da219334040463f3412ea86e9ddc4f4a7b38387
title: Custom Classification Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_harmonize_custom_use_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_harmonize_custom_use_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a7c2c6e1232bc1bd6e83ebfa14d197a721c9f48b0f1070adef16aaee034613f
description: Use this example to see how custom classifications are used to connect data from different data streams.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Custom Classification Use Cases

Use this example to see how custom classifications are used to connect data from different data streams.

If you have this data in the Ads data stream type:

![custom ads data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_custom_ads.png)

And you have this classification file for Product:

![custom product data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_custom_product.png)

In the Ads data stream, ‘Product Key’ is mapped to ‘Custom Classification 1:

![custom example1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_custom_example1.png)

The classification data stream is mapped in any data stream type, and the mapping looks like this:

![custom example2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_custom_example3.png)

You can now slice the data from the Ads data stream type using ‘Custom Classification 1’.

![custom example3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/harmonize/dato_harmonize_custom_example2.png)

If something changes, for example the color of Product ID ‘222’ changes, change the classification file and process it. You don’t need to reprocess the Ads data stream for the data to change.