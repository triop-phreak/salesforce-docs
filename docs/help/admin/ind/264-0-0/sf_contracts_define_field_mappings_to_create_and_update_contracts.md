---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed66821b770b31ef3ddfa84cd68b72970d6a4e23c37481b3bff333fdda494294
title: Define Field Mappings to Create and Update Contracts from sObjects with an Intuitive UI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_define_field_mappings_to_create_and_update_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_define_field_mappings_to_create_and_update_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0998031e00216e041629ced52cbffae4ede99fab4d9f4c9a853a23453d37aea9
description: Contract Admins can now use the new user-friendly mapping interface to easily create and update contracts from sObjects. Streamline operations across various use cases by using context service as an integrated method to create and update contracts from any sObject. Users can also benefit from the ContractsContextDefinition mapping that's shipped, which includes mappings for extracting data from Opportunity, Order, and Quote to facilitate contract creation and updates.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Define Field Mappings to Create and Update Contracts from sObjects with an Intuitive UI

Contract Admins can now use the new user-friendly mapping interface to easily create and update contracts from sObjects. Streamline operations across various use cases by using context service as an integrated method to create and update contracts from any sObject. Users can also benefit from the ContractsContextDefinition mapping that's shipped, which includes mappings for extracting data from Opportunity, Order, and Quote to facilitate contract creation and updates.

**Where**: This change applies to Lightning Experience in Enterprise, Unlimited, Professional, and Developer editions.

**Who**: To create context use case mappings, users need the CLM Admin User permission set.

**Why**: In previous releases, Salesforce Contracts offered support only for XML-based field mapping to facilitate the updating and creation of contracts from sObjects. Customers could use the out-of-the-box XML field mappings for Opportunity, Quote, and Order or establish custom field mappings to create and update contracts.

**How**: From Setup, in the Quick Find box, enter Context Service, select **Context Service Settings**, and then turn on Context Definitions. In the Quick Find box, enter Contracts Lifecycle Management, select **General Settings**, and then turn on Context Service for Salesforce Contracts.

## See Also

[Turn On Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US)

[Learn and Explore Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_learn_and_explore.htm&type=5&language=en_US)

[Configure Context Service to Create and Update Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_context_services_to_create_and_update_contracts.htm&release=264.0.0&type=5 "Context Service provides a mapping interface for creating and updating contracts from standard and custom objects. Context Service replaces the XML field mapping framework with a configurable, point-and-click approach.")