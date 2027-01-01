---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf9a22320096cffe9eacae06eddf8dfa2f80756ecd2343c494dd42fb729f6520
title: Integrating with a Downstream System Using DataRaptor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_integrating_with_a_downstream_system_using_dataraptor_236634.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_integrating_with_a_downstream_system_using_dataraptor_236634.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 125a21556e21b0291d6017f76ab8a0896f64f6ac98ca4e549d3f580960ba0104
description: Use DataRaptors to transform the JSON payload from an external system to Vlocity’s system, and vice versa.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Integrating with a Downstream System Using DataRaptor

Use DataRaptors to transform the JSON payload from an external system to Vlocity’s system, and vice versa.

DataRaptors support JSON and XML. Order Management uses DataRaptor bundles to parse and transform attribute data for order items and fulfillment requests for consumption by a third-party system. DataRaptors can update attributes for an entire Order or Fulfillment request, or for individual items.

Configuring the integration with a third-party system involves the following steps:

1. [Create a System Interface for Integration](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_system_interface_for_integration_235842.htm&release=264.0.0&type=5 "The System Interface defines the endpoint for an API URL that points to an external system. For example, /activate or /reserve. When you create a callout, you point to the system interface.")
2. Creating and Importing DataRaptor Bundles
3. Create a Callout Orchestration Item Definition for the Integration

- **[Integration DataRaptor Bundles](https://help.salesforce.com/s/articleView?id=ind.comms_t_integration_dataraptor_bundles_236649.htm&release=264.0.0&type=5)**  
    In Order Management Standard, DefaultSystemInterface supports the following configuration parameters:
- **[Creating and Importing DataRaptor Bundles](https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_and_importing_dataraptor_bundles_236731.htm&release=264.0.0&type=5)**  
    There are five DataRaptor bundles that you can specify for a Callout orchestration item. These bundles parse attributes to form corresponding JSON formats to request and receive data in a modular fashion.