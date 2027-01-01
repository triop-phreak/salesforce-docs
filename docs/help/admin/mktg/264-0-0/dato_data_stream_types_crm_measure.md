---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5771ea767056bed1625db6c04555e3ba46b65bbc78c03f127fc9f8b168addfc5
title: Measurements in the CRM Data Stream Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_crm_measure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_crm_measure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdad99554abc002bbee3306afa810f0af81e5db2ca1931b80ab46596a525187d
description: "There are two system-generated measurements, one for each CRM data stream type: Leads Count, and Opportunities Count. These measurements perform a distinct count at Lead Key and Opportunity Key level. For example, if you have a lead with three stages, the Leads Count measurement returns the result of one as opposed to three."
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Measurements in the CRM Data Stream Types

There are two system-generated measurements, one for each CRM data stream type: Leads Count, and Opportunities Count. These measurements perform a distinct count at Lead Key and Opportunity Key level. For example, if you have a lead with three stages, the Leads Count measurement returns the result of one as opposed to three.

The Opportunities data stream type supports mapping measurements. However, it’s recommended you use system-generated measurements to create any required calculations internally, as opposed to pulling them directly from the source.