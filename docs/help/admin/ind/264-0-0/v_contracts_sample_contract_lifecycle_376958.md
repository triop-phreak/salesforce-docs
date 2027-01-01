---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5b21b143304b708c7f5a1a6bb70778f88be3a1547ef9b65f57d2f40b072716a
title: Sample Contract Lifecycle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_sample_contract_lifecycle_376958.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_sample_contract_lifecycle_376958.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7562b28a03ff5f8563edddf7852f3935fe66cc090a5ee83aaee1d9ecd22a0d30
description: View a sample contract life cycle diagram.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Sample Contract Lifecycle

View a sample contract life cycle diagram.

![Sample contract lifecycle with stages and actions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/diagram_clm_samplecontractlifecycle.png)

- Blue rectangles represent intermediate states.
- Gray rectangles represent end states.
- Green diamonds represent actions.
- Yellow diamonds represent decisions.

## Contract Lifecycle Workflow

1. Draft the contract.
2. Submit the contract for approval or cancel the contract.
    
    1. If you cancel the contract, the life cycle ends.
    2. If you submit the contract for approval, go to step 3.
3. The contract goes into Awaiting Approval status. Approve or reject the contract.
    
    1. If the contract is rejected, it's canceled. The life cycle ends.
    2. If the contract is approved, go to step 4.
4. Negotiate the contract.
5. Send the contract for eSignature. The contract goes into Awaiting status.
6. Activate the contract. The contract goes into Activated status.