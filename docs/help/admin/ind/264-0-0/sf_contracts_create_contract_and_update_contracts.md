---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f96a952682b2c8c52a3938b1a24054aac0b13c34364ae1ec92cc4709f6095b66
title: Configure Contract Creation and Updates for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_contract_and_update_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_contract_and_update_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 113dcccb47d2015eccb76c934556d25ff4a1aa4fb48c5986e1642e3e15291fe8
description: Set up the field mappings that control how contract records are created and updated from source objects such as opportunities, orders, quotes, and custom objects.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configure Contract Creation and Updates for Salesforce Contracts

Set up the field mappings that control how contract records are created and updated from source objects such as opportunities, orders, quotes, and custom objects.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important XML field mapping has been deprecated. Use Context Service to configure field mappings.

The **Create Contract** and **Update Contracts** actions are available by default on opportunity, order, and quote objects. To enable these actions on other standard or custom objects, you must configure Context Service mappings and set up the action buttons for those objects.

Context Service maps data between the source object and the contract object. When a user creates or updates a contract, the application automatically populates contract fields based on these mappings. You can configure standard context definitions for common objects or create custom definitions for other use cases.

- **[Configure Context Service to Create and Update Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_context_services_to_create_and_update_contracts.htm&release=264.0.0&type=5)**  
    Context Service provides a mapping interface for creating and updating contracts from standard and custom objects. Context Service replaces the XML field mapping framework with a configurable, point-and-click approach.
- **[Limitations for Create Contract and Update Contracts APIs](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_known_limitations_for_create_contract_and_update_contracts_apis.htm&release=264.0.0&type=5)**  
    Current limitations for the create and update APIs that use Context Service.