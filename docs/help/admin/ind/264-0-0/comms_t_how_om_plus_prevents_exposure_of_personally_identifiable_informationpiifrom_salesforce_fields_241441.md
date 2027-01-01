---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7408fe5b6b0b20c8f8d8d5245cf1237e39966f23119b14d9cabe52208c1df74e
title: How OM Plus Prevents Exposure of Personally Identifiable Information (­PII)­ from Salesforce Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_how_om_plus_prevents_exposure_of_personally_identifiable_informationpiifrom_salesforce_fields_241441.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_how_om_plus_prevents_exposure_of_personally_identifiable_informationpiifrom_salesforce_fields_241441.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d2c63cf285fc270c0768b353f3b47a47ee4a164921e27c1627aa261ae190c44
description: The majority of PII sent to Order Management Plus is sourced from Salesforce. SFDC fields and attributes are two potential sources for PII. When a field participates in Mappings or in Conditions, the SFDC off-platform submit functionality retrieves all the fields required and passes them to Order Management Plus. These fields are stored in Order Management Plus, in the field Values JSON attribute on order items.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# How OM Plus Prevents Exposure of Personally Identifiable Information (­PII)­ from Salesforce Fields

The majority of PII sent to Order Management Plus is sourced from Salesforce. SFDC fields and attributes are two potential sources for PII. When a field participates in Mappings or in Conditions, the SFDC off-platform submit functionality retrieves all the fields required and passes them to Order Management Plus. These fields are stored in Order Management Plus, in the field Values JSON attribute on order items.

To prevent personal information from being exposed, Order Management Plus decomposition does not store any fields that do not participate in decomposition conditions. To accomplish this, the Offplatform Submit service separates Mappings fields and Conditions fields and sends them to Order Management Plus in separate fields. Decomposition only uses Mapping fields to derive downstream attributes and never stores them on Order Items. Any fields participating in conditions are stored in plain text format so any PIIs in conditions are highly discouraged.