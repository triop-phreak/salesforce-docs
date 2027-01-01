---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d73e37f87dc6677952bb4aa67e6e819dd6a84b4e8cf593ac0df3b29150508999
title: The Connection Between the CRM Data Stream Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_crm_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_crm_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7819019be43f765cea3471a59446516b14724e490982169487c3399b32330c3a
description: The CRM Leads and CRM Opportunities data stream types are connected by shared dimensions and attributes.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# The Connection Between the CRM Data Stream Types

The CRM Leads and CRM Opportunities data stream types are connected by shared dimensions and attributes.

Within the CRM Leads data stream type there’s a dimension called ‘Lead Converted Opportunity Key’ to which you’re supposed to map the Opportunity ID associated with the lead in question:

![crm\_comparison](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_connection1.png)

If the Lead Converted Opportunity Key is mapped in the CRM Leads data stream type, data fusion is applied automatically behind the scenes between the Lead Converted Opportunity Key and the Opportunity Key from the CRM (Opportunities) data stream type:

![data\_fusion\_crm](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_connection2.png)

After data fusion is established, data is consolidated from both sources for any matching Key values.

![crm\_opportunities](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_connection3.png)

This fusion takes place behind the scenes and can’t be accessed from the platform. Furthermore, because there can only be one fusion between two separate data stream types, you can’t create your own fusion between these two data stream types.