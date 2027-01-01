---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae3085136bd67e2a043bf79624a30db2350d30d2f5050f038249b3b583f2c351
title: Lead Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_crm_lead_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_crm_lead_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf771eb7e731994c52cdf2071e93be038a42d03741ed35d2ffdd3c16411dd887
description: The lead status value has direct implications on how the lead stage value is displayed over a selected date range.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Lead Status

The lead status value has direct implications on how the lead stage value is displayed over a selected date range.

The Lead Status can be one of the following three values:

- UNQUALIFIED
- QUALIFIED
- DELETED

Unqualified means that the lead’s potential hasn’t been fully actualized even after its last available Stage value on its Modified Date. Querying for such a lead for a date range that exceeds the lead’s last Modified Date still returns the last Stage value despite there not being any Stage value for that date range. For example, consider a lead whose last Modified Date for its ‘Nurturing’ Stage is Jan 31, 2019. Querying this lead’s data for a date range that relates to a much later period, Dec 1, 2019 to Dec 31, 2019, still returns the ‘Nurturing’ value:

![crm\_leads](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_lead_status_diagram1.png)

This is achieved with the query assigning the last Stage value, in this case ‘Nurturing’, from the last Modified Date indefinitely:

![crm\_lead\_diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_lead_status_diagram2.png)

Qualified means that a lead’s potential had been fully actualized. As such, querying for such a lead for a date range that exceeds the lead’s last Modified Date returns no data. For example, consider a lead whose last Modified Date for its ‘Nurturing’ Stage is Jan 31, 2019. Querying this lead’s data from February 1, 2019 onwards returns no data:

![leads\_qualified](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_lead_status_diagram3.png)

Deleted means that the lead is no longer relevant. Querying the data for such a lead returns no data, irrespective of the date range.