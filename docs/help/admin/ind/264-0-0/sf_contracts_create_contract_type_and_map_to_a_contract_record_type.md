---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a2616a2651a4f458171e7b575ffcebdeb4be2e3b35df6cdeaae290904d72f24
title: Create Contract Type and Map to a Contract Record Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_contract_type_and_map_to_a_contract_record_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_contract_type_and_map_to_a_contract_record_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8bef3f77342e3f370ff1827ebc2b577f925672385ea7a2b4e2e418e3e31d56d
description: Using contract type, you can manage different types of contracts within an org. From Setup, you can create a contract type or clone an existing contract type and modify it and map the contract type to one or more record types.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create Contract Type and Map to a Contract Record Type

Using contract type, you can manage different types of contracts within an org. From Setup, you can create a contract type or clone an existing contract type and modify it and map the contract type to one or more record types.

The default contract type is mapped to the contract lifecycle management record type.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note One contract type can be mapped to multiple record types. However, one record type can only be mapped to a single contract type.

1. Create a contract type:
    1. From **Setup**, in the **Quick Find** box, enter Contract Type.
    2. Click **Contract Type**.
    3. Click **New**.
    4. Enter these details:
        
        - **Name**: Enter a name for the contract type.
        - **Sub Type**: Enter record name that you want to associate with this contract type.
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
            
            Note Sub Type is a comma-separated field that allows you to add multiple contract record types for a contract type.
        - **Is Default**: If you want to define the new contract type as the default contract type.
    5. Save your changes.
2. Clone an existing contract type to create a contract type:
    1. Click the settings icon and select **Clone**.
    2. Enter these details:
        
        - **List Name**: Name of the contract type.
        - **List API Name**: API name of the contract type.
        - Select who can see the list view.
    3. Save your changes.