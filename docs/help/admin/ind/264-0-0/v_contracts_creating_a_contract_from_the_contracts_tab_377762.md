---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ac04455f9c7afb1190d1dd29ed4c0a163a0804c24172738852eb85a12777a24
title: Creating a Contract from the Contracts Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_creating_a_contract_from_the_contracts_tab_377762.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_contract_from_the_contracts_tab_377762.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cbb048043c93da9d7441cbc5e5c7e2b9917086a15294fdd9a05bc86fec28a229
description: You can create a contract from the Contracts tab, instead of from another object.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a Contract from the Contracts Tab

You can create a contract from the Contracts tab, instead of from another object.

To create a contract from the Contracts tab:

1. On the Contracts tab, click **New**.
    
    ![Contracts page screenshot New button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_contract_from_the.jpg)
    
    You must enter the contract and contract line item information.
2. From the **Record Type of new record** picklist, select the **Contract Type**.
    
    ![Select Contract Record Type screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_contract_from_the_1.jpg)
3. Click **Continue**.
4. Enter the contract information. For more information, see [Creating a Contract from an Opportunity, Order, or Quote](https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_contract_from_an_opportunityorderor_quote_377576.htm&release=264.0.0&type=5 "When you create a contract from an opportunity, order, or quote, Vlocity CLM automatically links the contract record to the parent object record from which it was created. For example, Vlocity CLM automatically links the contract record to the opportunity.").
5. After you save the contract, on the Contract record detail page, scroll to the **Contract Line Items** related list.
6. Click **New Contract Line**.
7. Enter the information for the first contract line item.
    
    - **Name** is the line item name.
    - **Product** is a lookup to the product with which this line item is associated.
    - **Contract** is a lookup to the Contract object with which this line item is associated.
    - **Product Number** is a key of the Product record derived from the Product2 table.
    - **Effective Start Date** is the date that denotes the effective start date for the contract line item.
    - **Effective End Date** is the date that denotes the effective end date for the contract line item.
    
    ![New Contract Line screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/create_a_contract_from_the_2.jpg)
8. Click **Save**, or, to create more contract line items, slick **Save & New**.
9. Repeat steps 7 and 8 for all of the contract line items.