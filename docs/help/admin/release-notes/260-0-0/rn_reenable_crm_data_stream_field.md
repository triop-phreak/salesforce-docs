---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9124c5ac08d59bd91a5451274f38cd4279cc6f17134fc8b98ba66456d403ae1f
title: Re-enable a Disabled Salesforce CRM Connector Data stream Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_reenable_crm_data_stream_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_reenable_crm_data_stream_field.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63273069d35679144fb8bd8ccfa1e5ce85b2e115f5d30029e30df1e6d285e390
description: Resume data ingestion for a previously disabled field in a Salesforce CRM data stream. If a field becomes relevant again, you can re-enable it without creating a new data stream.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Re-enable a Disabled Salesforce CRM Connector Data stream Field

Resume data ingestion for a previously disabled field in a Salesforce CRM data stream. If a field becomes relevant again, you can re-enable it without creating a new data stream.

**Where:** This change applies to Data 360 in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This change is available starting in February 2026.

**Who:** In the Data 360, on the **Data Streams** tab, select the Salesforce CRM connector data stream. Click **Add Source Field** or redeploy the existing data stream. You can also enable a field using the Data 360 Connect REST API.

#### See Also

- [_Salesforce Developer_: updateDataStream](https://developer.salesforce.com/docs/data/connectapi/references/spec?meta=updateDataStream)
- [_Salesforce Help_: Disable or Re-enable a Salesforce CRM Connector Data Stream Field](https://help.salesforce.com/s/articleView?id=sf.c360_a_crm_disable_or_reenable_data_stream_field.htm&language=en_US)
- [_Salesforce Help_: Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=sf.c360_a_create_crm_data_stream.htm&language=en_US)