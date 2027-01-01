---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1045450181107d8d3b4ca4734374abfe1873f7e5956f9cef05f72278eabfd46
title: MDP Data Stream Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_stream_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3342bca3a0dcbb41fc0dc8d613b7dbef885db99c71e48c4c9e1adc92d8885736
description: Marketing Cloud Intelligence Data Pipelines includes different data stream types to map your data. A data stream type defines which MDP fields are available for mapping based on your data source. For example, if your data source contains campaign, placement, and ad ID fields, MDP recognizes this as ads data and offers the Ads data stream type when mapping.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Data Stream Types

Marketing Cloud Intelligence Data Pipelines includes different data stream types to map your data. A data stream type defines which MDP fields are available for mapping based on your data source. For example, if your data source contains campaign, placement, and ad ID fields, MDP recognizes this as ads data and offers the Ads data stream type when mapping.

- **[MDP Competitive Data Stream Type](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_comp.htm&release=264.0.0&type=5)**  
    The competitive data stream type is suitable for datasets coming from public APIs and competitive analysis tools. This data stream type is designed to fit multiple content worlds, all under the competitive data category. It includes vendor-specific measurements like Facebook page and Twitter likes and generic measurements suitable for multiple cases, such as lifetime likes.
- **[MDP CRM Data Stream Types](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_crm.htm&release=264.0.0&type=5)**  
    CRM stands for Customer Relationship Management. There are two data stream types for uploading CRM data. One type for uploading leads data called CRM Leads, and one for opportunities data called CRM. The CRM data stream type is equipped with slowly changing type 2 dimensions such as lead stage, lead status, and lead modified date. The CRM leads data stream type ingests data from lead generation platforms such as Marketing Cloud Account Engagement, Hubspot Marketing, and Intercom. It also ingests data from CRM platforms such as Salesforce, Sugar CRM, and CRM Creation.
- **[MDP Ecommerce Data Stream Type](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_ecomm.htm&release=264.0.0&type=5)**  
    The ecommerce data stream type ingests different data types from ecommerce platforms. It provides levels of data for product catalogs, placed orders, number of purchased items within each order, and more.
- **[MDP Generic Data Stream Type](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_generic.htm&release=264.0.0&type=5)**  
    The generic data stream type ingests data that doesn’t comply with any of the existing MDP data models. All entities in a generic data stream type are in a many-to-many relationship. It offers 50 custom attributes for each entity and 100 custom measurements. The generic data stream type is flexible and caters to a wide range of data types.
- **[MDP Messaging Data Stream Type](https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_messaging.htm&release=264.0.0&type=5)**  
    The messaging data stream type ingests email, mobile phone, and journey data. A message can be in the form of an email, text message, or app notification. It’s typically associated with measurements such as how many people received, opened, or clicked a message. Txhis data stream type can be used to ingest data from platforms such as Marketing Cloud Engagement, Marketo, and Adobe.