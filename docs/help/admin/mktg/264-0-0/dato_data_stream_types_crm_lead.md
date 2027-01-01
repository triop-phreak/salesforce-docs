---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b4742638c4d8c92c6d53b0fe16743047c4466f5a34fbd486eb7fe903e8f3afc
title: Lead Stage Dimension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_crm_lead.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_crm_lead.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8925ff7f24cc60ac7a23837b66a051c75664f626098bfbb76c665fc4ddc399d7
description: The Lead Stage, one of the attributes of the Lead Entity, is a type 2 dimension from the CRM leads data stream type. Over its life-span, it evolves and changes until it hopefully converts to an Opportunity.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Lead Stage Dimension

The Lead Stage, one of the attributes of the Lead Entity, is a type 2 dimension from the CRM leads data stream type. Over its life-span, it evolves and changes until it hopefully converts to an Opportunity.

Each of the new Stage values and the Dates on which these changes have taken place is what constitutes the history of its attribute values:

![lead\_stage\_graph](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_graph.png)

Unlike the behavior of type 1 dimensions that can only hold one value (per Entity Key), a type 2 dimension can retain a full history of its attribute values due to how it’s stored in the database. Each Lead Key is broken-down into additional rows. Each row holds the new Lead Stage value alongside the date on which this change occurred, the Modified Date. These additional rows are identified by a unique Lead Detail ID. It’s the same Lead Key over multiple rows with different Lead Detail IDs:

![lead\_stage\_attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_image1.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note The Lead Detail ID can’t be accessed from within the platform, that is, you can’t select the Lead Detail ID from within a widget. For example, when you want to see all the stage values of a certain Lead Key. Its use is purely internal for the purpose of keeping a history of attribute values as previously described.

Querying your data for a certain date range always returns the last updated Stage value for the last Modified Date within the selected date range, not a list of all the values leading up to the last Modified Date. To use the earlier dataset as an example, querying for Lead Key 135711 from 1/1/2019 to 22/1/2019 doesn’t return 3 values: 'New', 'Working' and 'Nurturing', but rather only the updated (last) value for that date range, for example,‘Nurturing’.