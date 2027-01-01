---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbd557928514e64a1546fc26b85dbf68a2db3843b2cd37866d978756a5f5e1f0
title: Integration Configuration Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_integration_configuration_workflow_235389.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_integration_configuration_workflow_235389.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28216cb6fd1fb42bb63d99e81c407e09eed28fdc8e44b78d1336ae133f9c782f
description: "Assuming you've already created an orchestration plan definition, here's the general flow for integrating with an external system:"
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Integration Configuration Workflow

Assuming you've already created an orchestration plan definition, here's the general flow for integrating with an external system:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

You can make multiple interfaces for each system. Not only can each interface can have multiple endpoints, you can also set up different adapters (for example, one for synchronous responses and one for asynchronous responses).

1. Create a System record. This record contains the API URL for the system that you plan to communicate with. See [Create a System Record for Industries Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_system_record_for_industries_ordermanagement_235785.htm&release=264.0.0&type=5 "When setting up an integration adapter, use the System record to hold the API URL for the system that Order Management is integrating with.")
2. Create a System Interface record. This record contains the endpoint for the specific thing that you want to do in the external system. For example, if a given system allows you to reach an /activate endpoint, you enter that here. You associate this record with the System that you created earlier. See [Create a System Interface for Integration](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_system_interface_for_integration_235842.htm&release=264.0.0&type=5 "The System Interface defines the endpoint for an API URL that points to an external system. For example, /activate or /reserve. When you create a callout, you point to the system interface.")
3. Create a callout definition. A callout is an orchestration item that uses the information specified in the System and System Interface records to communicate with the external system. You can also associate the callout with a DataRaptor, and with a specific implementation. [Creating a Callout Orchestration Item Definition](https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_a_callout_orchestration_item_definition_235909.htm&release=264.0.0&type=5 "Order Management communicates with external systems using a special orchestration item called a callout (or callout task).")