---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0815c20f06207aaa4de49641d900ec03b8078ee0dea5d9ecf9294ec5f8d25a5
title: Integration Definition for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_integrate_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7babbe25c0763ae8e763246ea714700bd7ebe38d6994be9362d9fd0dbdf1ce8
description: Integration definitions are the connective tissue between Salesforce and external systems. Integration definitions enable various Salesforce capabilities such as Dynamic Revenue Orchestrator, Salesforce Flow, and Mulesoft Direct apps make callouts to external systems. Advertising Sales Management comes with a standard provider that you can use to configure an integration definition for your ad sales business processes or you can create an Apex-based integration definition.
products:
  - Media
release: "264"
---
# Integration Definition for Advertising Sales Management

Integration definitions are the connective tissue between Salesforce and external systems. Integration definitions enable various Salesforce capabilities such as Dynamic Revenue Orchestrator, Salesforce Flow, and Mulesoft Direct apps make callouts to external systems. Advertising Sales Management comes with a standard provider that you can use to configure an integration definition for your ad sales business processes or you can create an Apex-based integration definition.

System integrators can only create one integration definition to make external system callouts. If you require to make callouts to multiple external systems, system integrators must create a custom process for the callouts.

- **[Standard Integration Definition for Ad Sales Business Processes](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_definition_standard.htm&release=264.0.0&type=5)**  
    The purpose-built AdServerIntegrationProvider standard provider comes with a preconfigured set of attributes that enable system integrators to define the external system API resources that ad sales business processes must make callouts to. System integrators must create an integration definition and use the standard provider to define the integration scope.
- **[Apex-Based Integration Definition for Ad Sales Business Processes](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_definition_apex.htm&release=264.0.0&type=5)**  
    The standard provider that's comes with Advertising Sales Management send a fixed set of advertisement campaign order information to external systems. System integrators can create an Apex-based integration definition to send ad sales order information that's customized to the requirements of the publisher to their external systems.
- **[Outbound Integration Definition Resources in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_integrate_definition_payload.htm&release=264.0.0&type=5)**  
    The integration definition that the system integrator configures sends ad sales data to external ad server instances in a specific format. The predetermined format is designed to make sure that it is compatible with commonly used ad servers such as Google Ad Manager, FreeWheel, and Trinton Digital's TAP Advertising Server.