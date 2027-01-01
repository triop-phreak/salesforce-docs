---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7e3d14d9cecdb022666b5d4f99e541721029af9f7135d256c1bdd9ed6a47821
title: MDP CRM Data Stream Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_stream_types_crm.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_crm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8795a2e79531d0698b1ae36130acdab9c8f03615e02ca565609d0ca86b4664e0
description: CRM stands for Customer Relationship Management. There are two data stream types for uploading CRM data. One type for uploading leads data called CRM Leads, and one for opportunities data called CRM. The CRM data stream type is equipped with slowly changing type 2 dimensions such as lead stage, lead status, and lead modified date. The CRM leads data stream type ingests data from lead generation platforms such as Marketing Cloud Account Engagement, Hubspot Marketing, and Intercom. It also ingests data from CRM platforms such as Salesforce, Sugar CRM, and CRM Creation.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP CRM Data Stream Types

CRM stands for Customer Relationship Management. There are two data stream types for uploading CRM data. One type for uploading leads data called CRM Leads, and one for opportunities data called CRM. The CRM data stream type is equipped with slowly changing type 2 dimensions such as lead stage, lead status, and lead modified date. The CRM leads data stream type ingests data from lead generation platforms such as Marketing Cloud Account Engagement, Hubspot Marketing, and Intercom. It also ingests data from CRM platforms such as Salesforce, Sugar CRM, and CRM Creation.

- **[MDP Slowly Changing Dimensions Type 2](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_crm_type2dim.htm&release=264.0.0&type=5)**  
    With CRM data, opportunity or lead attributes are updated over time because an opportunity can go through different stages. The CRM leads data stream type uses the slowly changing dimensions type 2 method to enable a data display suitable for these changes in dimension values. After a dimension’s value changes, the new value appears from the modification date and onwards. The value isn’t updated retroactively.
- **[MDP Differences Between Leads and Opportunity Data Stream Types](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_crm_diffs.htm&release=264.0.0&type=5)**  
    The difference between Leads and Opportunity data stream types is seen by their Type 2 dimensions.
- **[MDP Measurements in the CRM Data Stream Types](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_crm_measure.htm&release=264.0.0&type=5)**  
    There are two system-generated measurements, one for each CRM data stream type: Leads Count, and Opportunities Count. These measurements perform a distinct count at Lead Key and Opportunity Key level. For example, if you have a lead with three stages, the Leads Count measurement returns the result of one as opposed to three.