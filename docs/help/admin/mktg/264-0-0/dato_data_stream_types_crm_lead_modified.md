---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be36e4ff941d1290fe0f29e91f23be16b69039e25b8a67d1ffc0d6bee0ae917f
title: Lead Modified Data in the CRM Data Stream Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_crm_lead_modified.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_crm_lead_modified.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77f9978ff941808e3c5b0d128af7db7eb49e78f3eafb0365c99d6ef4514b165e
description: The Lead Modified Date is mandatory and serves as the only date-type field in the CRM data stream types. It allows you to put the data on a timeline or have it filtered by date.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Lead Modified Data in the CRM Data Stream Type

The Lead Modified Date is mandatory and serves as the only date-type field in the CRM data stream types. It allows you to put the data on a timeline or have it filtered by date.

The Lead Modified Date is the date on which the other type 2 dimensions within this data stream type, Lead Stage, and Lead Status, have changed their values.

![lead\_modified\_date](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_lead_modified.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note The Lead Modified Date dimension is strictly associated with these two dimensions. If for example a certain type 1 attribute such as Lead Source changes, this new Lead Source value isn’t associated with a Lead Modified Date.

Since there are only Modified Date values for when the type 2 dimensions change their values, this produces a ‘data gap’ for any date values other than those specific Modified Date values. For example, in the Stage Timeline, if you query the data between 15/1/2019 and 19/1/2019, you don’t have any data for this date range:

![lead\_diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_lead_modified_diagram.png)

The query fills in the data gap by creating Modified Date values between the two available Modified Date values. It stretches or duplicates the first Stage value across that date range, thus creating data continuity.

![lead\_diagram\_3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_lead_modified_diagram2.png)

This allows for data to match the query, as shown below:

![lead\_diagram\_3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_lead_modified_diagram3.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note The first part of the Lead lifecycle (between creation and first stage) is more sensitive than the other stages, since its accuracy depends on whether all the historic data is pulled in. For example, if data is pulled in from the Jan 16, 2019 onwards, any Lead Stage changes that have taken place before the 16th are unknown, because that data isn’t being pulled. In such a case, stretching the ‘Working’ value all the way back to the Jan 13, 2019 may not be true for some of the dates before Jan 16, 2019. If you need accurate historical data from when the Lead was first created, make sure you pull in the historical data accordingly.

This method carries through for all the other data gaps; however from the first stage onwards, the Modified Dates, and Stage values are stretched forward as opposed to backwards. So the ‘Working’ Stage value is stretched across from the Jan 23rd until one day prior to the date on which it changes again for example, until January 23rd. On the 27th it changes again to ‘Nurturing’ which is true until the Jan 30th and so on.

![lead\_modified](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_lead_modified_diagram4.png)