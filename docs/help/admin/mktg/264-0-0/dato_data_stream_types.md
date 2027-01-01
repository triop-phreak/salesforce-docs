---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ee71d27245c8ccd7d6b833d3a771b514b01cc27e90d752a4ff20c22b16d87e9
title: Data Stream Types in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ea6ee3cd2b4ae914f559af69431ade47d3f910ec5a0ef499b44b2e92065c88b
description: Marketing Cloud Intelligence includes different data stream types to map your data. A data stream type defines which Marketing Cloud Intelligence fields are available for mapping based on your data source. For example, if your data source contains campaign, placement, and ad ID fields, Marketing Cloud Intelligence recognizes this as ads data and offers the Ads data stream type when mapping.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Data Stream Types in Marketing Cloud Intelligence

Marketing Cloud Intelligence includes different data stream types to map your data. A data stream type defines which Marketing Cloud Intelligence fields are available for mapping based on your data source. For example, if your data source contains campaign, placement, and ad ID fields, Marketing Cloud Intelligence recognizes this as ads data and offers the Ads data stream type when mapping.

- **[Classification Data Stream Type](https://help.salesforce.com/s/articleView?id=mktg.dato_data_classifcation_data_stream.htm&release=264.0.0&type=5)**  
    Classification data streams are used to apply a classification logic that exists in a secondary data source to your primary data.
- **[Competitive Data Stream Type](https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_comp.htm&release=264.0.0&type=5)**  
    The competitive data stream type is suitable for datasets coming from public APIs and competitive analysis tools. This data stream type is designed to fit multiple content worlds, all under the competitive data category. It includes vendor-specific measurements like Facebook page and Twitter likes and generic measurements suitable for multiple cases, such as lifetime likes.
- **[CRM Data Stream Types](https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_crm.htm&release=264.0.0&type=5)**  
    CRM stands for Customer Relationship Management. There are two data stream types for uploading CRM data. One type for uploading leads data called CRM Leads, and one for opportunities data called CRM. The CRM data stream type is equipped with slowly changing type 2 dimensions such as lead stage, lead status, and lead modified date.
- **[Data Stream Jobs Data Stream Type](https://help.salesforce.com/s/articleView?id=mktg.dato_data_jobs_stream_type.htm&release=264.0.0&type=5)**  
    The data stream jobs data stream type allows you to view statistics and information relevant to the execution of your data streams. The data included in this data stream type is the same as the data displayed in the data stream's log.
- **[Ecommerce Data Stream Type](https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_ecomm.htm&release=264.0.0&type=5)**  
    The ecommerce data stream type ingests different data types from ecommerce platforms. It provides levels of data for product catalogs, placed orders, number of purchased items within each order, and more.
- **[Generic Data Stream Type in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_generic.htm&release=264.0.0&type=5)**  
    The generic data stream type ingests data that doesn’t comply with any of the existing Marketing Cloud Intelligence data models. All entities in a generic data stream type are in a many-to-many relationship. It offers 50 custom attributes for each entity and 100 custom measurements. The generic data stream type is flexible and caters to a wide range of data types.
- **[Messaging Data Stream Type in Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_messaging.htm&release=264.0.0&type=5)**  
    The messaging data stream type ingests email, mobile phone, and journey data. A message can be in the form of an email, text message, or app notification. It’s typically associated with measurements such as how many people received, opened, or clicked a message. This data stream type can be used to ingest data from platforms such as Salesforce Marketing Cloud, Marketo, and Adobe.