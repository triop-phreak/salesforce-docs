---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 151c9b85f983afc396bfb56af704eeef19445a47339d62c86faf1f3e119de858
title: Differences Between Leads and Opportunity Data Stream Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_crm_diffs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_crm_diffs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7012e6c362a248813917784bf9c201096fbda6bbe4743f92f61ee249781d34ee
description: The difference between Leads and Opportunity data stream types is seen by their Type 2 dimensions.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Differences Between Leads and Opportunity Data Stream Types

The difference between Leads and Opportunity data stream types is seen by their Type 2 dimensions.

![Comparing type 2 dims for Opportunities vs Leads](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/data_streams_crm_vs_leads.png)

Both CRM data stream types have the same Type 2 dimensions with the exact same behavior. The Opportunity data stream type has an additional Type 2 dimension called Opportunity Expected Close Date. This attribute is another opportunity attribute whose value changes over time as part of the sales process.

Another difference is that the Opportunities data stream type also allows for measurements to be mapped, whereas the Leads data stream type doesn’t.