---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 611c6ce4ecc7d1f377b4952c06cda78e73d0872ea197e85155f5dc3457129441
title: Act on Data in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_act_on_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_act_on_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61a364778ddd8b3146463cab7fd1a679145bd08248cdefc6123b37858aa3f6af
description: Take action on segmented data on an activation target, like Meta or Marketing Clound Engagement, using activation. Share Data 360 objects with third-party partners using data shares. Monitor data events in near real-time in Data 360 with data actions.
products:
  - Data 360
release: "264"
---
# Act on Data in Data 360

Take action on segmented data on an activation target, like Meta or Marketing Clound Engagement, using activation. Share Data 360 objects with third-party partners using data shares. Monitor data events in near real-time in Data 360 with data actions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

- **[Activation and Activation Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_activation.htm&release=264.0.0&type=5)**  
    Activation is the process that publishes a segment to your activation platforms, allowing you to take action on that data. An activation target is used to store authentication and authorization information for a given activation platform, like Marketing Cloud Engagement or Meta.
- **[Clean Rooms](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_clean_rooms.htm&release=264.0.0&type=5)**  
    Use a clean room to collaborate securely on audience data with other parties without exposing raw data or compromising confidentiality. Providers can use their data to help companies find appropriate audiences for their products and services. Consumers can use the insights to refine their targeting strategies. Use case templates enforce rules around input data, supported queries, and privacy regulations.
- **[Data Shares](https://help.salesforce.com/s/articleView?id=data.c360_a_data_shares.htm&release=264.0.0&type=5)**  
    Data Shares provide easy access for external systems to use data in Data 360. With access to data lake objects (DLOs), data model objects (DMOs), and calculated insight objects (CIOs), you can build powerful analytical insights and machine learning models. Zero copy data sharing with data shares lets you share Data 360 objects without loading the data into an external system and gives you near real-time access to data.
- **[Data Actions in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_actions_cdp.htm&release=264.0.0&type=5)**  
    Monitor data changes in data model objects and calculated insight objects in Data 360, and send the change data events to the Salesforce Platform Event, Marketing Cloud Engagement, Webhook, or Amazon Kinesis targets.
- **[Enrich Your Org with 360 Data and Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_enrich_your_org_with_data_and_insights.htm&release=264.0.0&type=5)**  
    Add cleaned and harmonized data from across your organization to your org through Data 360 enrichments. Create related list and copy field enrichments for your record pages with data from Data 360.
- **[Automate Flows in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_orchestrate_a_workflow_in_customer_data_platform.htm&release=264.0.0&type=5)**  
    Define automations and chain together Data 360 processes that include ingestion (Salesforce CRM and Amazon S3 data streams), segmentation and activation, identity resolution, and calculated insights. You can run processes in a sequence as needed instead of waiting to run them at a scheduled time. For example, you can chain the processes to refresh calculated insights or run segmentation when data ingestion is completed. You can define automations to monitor flow runs or check their progress. Use Flow Builder to create Data 360 flows. With Flow Builder, you can build complex enterprise-scale automation with automated triggers, reusable building blocks, and prebuilt solutions.