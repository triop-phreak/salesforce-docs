---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a941e871901e445f007c8e30c325a82426d4080438232e0a5c9928d1fa67f2fc
title: Renewing a Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_renewing_a_contract_377142.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_renewing_a_contract_377142.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f85ca355cab158ffd690afd7045a8bde3925c7f211f1f9ed5675225a60dea77d
description: Vlocity CLM can generate renewal notifications before contract expiration.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Renewing a Contract

Vlocity CLM can generate renewal notifications before contract expiration.

If contracts are not flagged for automatic renewal, a person must work to renew the contract. The person searches for contracts expiring within a specified amount of time and then initiates the renewal process. Vlocity provides a sample renewal process in an Omniscript. Alternatively, Vlocity can notify the a person that a contract is coming up for renewal, using the Renewal Notification feature.

- Vlocity CLM converts the contract and line items to a new opportunity and opportunity line items, called the renewal opportunity. Vlocity CLM sends a notification to the appropriate person. The contract administrator configures when Vlocity CLM generates the renewal opportunity. For example, the default lead time may be three months before expiration.
    
    Use this process for complex contracts, including B2B contracts.
- Vlocity CLM automatically generates a new quote or order. The lead time is typically shorter. Vlocity CLM can send the new contract document to the customer for signature. After the customer signs the contract, the contract goes into effect.
    
    Use this process for simple contracts, such as customer and small business contracts.

You can send renewal notifications for expiring contracts and create renewal Opportunities and assign them to the proper salesperson.

The renewal process uses the Renew Contract reference process, which Omniscript implements.

To renew a contract:

1. On the Contract record detail page, click **Renew Contract**.
    
    ![Renew a contract screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/renew_a_contract.jpg)
    
    The **Extend or Renew** page opens.
    
    ![Extend or renew screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/renew_a_contract_1.jpg)
2. From the **Renew or Extend** picklist, select one of the following options:
    
    - To extend the existing contract, select **Extend the same contract**.
    - To create an entirely new contract, select **Create new**.
3. Click **Next**.
4. If you chose to extend the same contract, follow these steps:
    
    1. Enter the number of months for which to extend the contract.
    2. Click **Update Contract**.
    3. Click **Done**.
    
    ![Extend the same contract screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/renew_a_contract_2.jpg)
5. If you chose to create a new contract, follow these steps:
    
    1. Enter the number of months for the new contract term.
    2. Click **Create new contract and line items**.
    3. Click **Done**.
    
    ![Create a new contract screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/renew_a_contract_3.jpg)