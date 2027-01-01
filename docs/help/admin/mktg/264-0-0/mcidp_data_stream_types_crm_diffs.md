---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fb015bd962c60951d683534833456a335ccafb6252a88fcff8d7629b0cd5263
title: MDP Differences Between Leads and Opportunity Data Stream Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_stream_types_crm_diffs.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_crm_diffs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 571dbbc9ec86100d9c34b95104c771fce3ce9de4729f060099b754e6663cdc43
description: The difference between Leads and Opportunity data stream types is seen by their Type 2 dimensions.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Differences Between Leads and Opportunity Data Stream Types

The difference between Leads and Opportunity data stream types is seen by their Type 2 dimensions.

![Comparing type 2 dims for Opportunities vs Leads](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_streams_crm_vs_leads.png)

Both CRM data stream types have the same Type 2 dimensions with the exact same behavior. The Opportunity data stream type has an additional Type 2 dimension called Opportunity Expected Close Date. This attribute is another opportunity attribute whose value changes over time as part of the sales process.

Another difference is that the Opportunities data stream type also allows for measurements to be mapped, whereas the Leads data stream type doesn’t.