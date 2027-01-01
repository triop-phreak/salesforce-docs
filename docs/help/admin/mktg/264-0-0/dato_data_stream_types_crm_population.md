---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7e929ec6399e06cbdefd1766985723e8715ef4abd686a28c079e4af96e7577b
title: Population of the Opportunity ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_crm_population.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_crm_population.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 811dd3b4a69561fde1feb3399f26f66acbcc6070d6ca4a7885e559eaeb43b5b9
description: The opportunity ID is populated for each lead that’s populated in the source data.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Population of the Opportunity ID

The opportunity ID is populated for each lead that’s populated in the source data.

In Salesforce for example, if upon Lead conversion the appropriate ‘Convert Lead’ button is pressed (as shown below), then this field is automatically populated. You still must make sure that you include this field in your data stream query so that it’s included in the returned result. You can then map it to the Lead Converted Opportunity Key appropriately.

![convert\_lead](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_opportunity.png)

If this procedure isn’t regularly followed within Salesforce, you have to pull this dimension value from elsewhere (perhaps using another field or even perhaps another table within Salesforce). Otherwise the fusion can’t work without the Lead Converted Opportunity Key being mapped.

When looking at fused or connected data for Leads and Opportunities, expect to see ‘gaps’, for example, leads or opportunities, which don’t seem to be connected to anything. For example, if you have leads that haven’t matured into opportunities yet, or opportunities that never started off as leads in the first place. In both cases, the leads and opportunities don’t have matching keys and the fusion doesn’t work, leaving these items to appear as gaps in a fused display.