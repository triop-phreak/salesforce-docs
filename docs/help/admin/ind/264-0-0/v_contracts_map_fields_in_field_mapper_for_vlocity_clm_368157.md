---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81d2a799c76821fe43649d878df73f2d546c0433a320b6990ba358c844f87e17
title: Map Fields In Field Mapper for Vlocity CLM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_map_fields_in_field_mapper_for_vlocity_clm_368157.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_map_fields_in_field_mapper_for_vlocity_clm_368157.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5037275e0771523bc0298011a0c417fc3384622832f195c4f4c7ae2a54d22fb
description: Vlocity CLM uses Field Mapper to create contracts. You can map fields from opportunities, orders, and quotes to fields in contracts. Field Mapper maps data to move it between custom objects and Vlocity Contract and Contract Line Item objects. Both the create contract and renew contract processes use field mappings.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Map Fields In Field Mapper for Vlocity CLM

Vlocity CLM uses Field Mapper to create contracts. You can map fields from opportunities, orders, and quotes to fields in contracts. Field Mapper maps data to move it between custom objects and Vlocity Contract and Contract Line Item objects. Both the create contract and renew contract processes use field mappings.

You must map these fields:

- Opportunity to Contract
- OpportunityLineItem to ContractLineItem
- Quote to Contract
- QuoteLineItem to ContractLineItem
- Order to Contract
- OrderItem to ContractLineItem

To map fields for Vlocity CLM:

1. Go to the Field Mapper tab.
2. From the **Source Object** list, select **Opportunity<Opportunity>**.
3. From the **Destination Object** list, select **Contract <Contract>**.
4. Click **Load Settings**.
    
    Fields on the left are fields in the source object—Opportunity. Fields on the right are fields in the destination object—Contract. The specific fields you see depends on how your org is set up.
    
    To map a field from the Opportunity to the Contract, you must select the fields to map from the list on the left and select the field from the Contract on the right.
5. Each object may contain child objects, which also contain fields. To see source object children and their fields, click **Select**.
    
    The Field Selection dialog box opens.
    
    ![The Field Selection window lists each object its child objects, and associated fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/map_fields_for_vlocity_clm.jpg)
6. Select the field. If more child object fields exist, they appear in another list. You can select another field. Again, if more child object fields exist, they appear in a third list. Select the appropriate fields.
    
    ![Field Mapper window that let's you map the field, and its associated child object fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/map_fields_for_vlocity_clm_1.jpg)
7. When you are done mapping fields, click **Save**.