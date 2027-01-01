---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eeee30269431a7df194bcb73dcf79f7c41d9041596ef5986e905805331281763
title: MDP Measurements in the CRM Data Stream Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_stream_types_crm_measure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_crm_measure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c71bd6407973ade37d2fd6cba2a490857efa2dc60a5293f32940d9cd99c309fc
description: "There are two system-generated measurements, one for each CRM data stream type: Leads Count, and Opportunities Count. These measurements perform a distinct count at Lead Key and Opportunity Key level. For example, if you have a lead with three stages, the Leads Count measurement returns the result of one as opposed to three."
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Measurements in the CRM Data Stream Types

There are two system-generated measurements, one for each CRM data stream type: Leads Count, and Opportunities Count. These measurements perform a distinct count at Lead Key and Opportunity Key level. For example, if you have a lead with three stages, the Leads Count measurement returns the result of one as opposed to three.

The Opportunities data stream type supports mapping measurements. However, it’s recommended you use system-generated measurements to create any required calculations internally, as opposed to pulling them directly from the source.