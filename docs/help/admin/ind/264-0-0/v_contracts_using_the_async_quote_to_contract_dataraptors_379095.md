---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 712dc167c07ea717d8a458b5240c7e49857708caab5c4faf2a6216080f67f9b8
title: Using the Async Quote To Contract Omnistudio Data Mappers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_using_the_async_quote_to_contract_dataraptors_379095.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_async_quote_to_contract_dataraptors_379095.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe007129a6f91048ae20d3a214da0ff3d6bcb5783443947807f3242e1b7bbfbf
description: You can use two extract Omnistudio Data Mappers to help you get data for asynchronous processing of large quotes to contracts.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Using the Async Quote To Contract Omnistudio Data Mappers

You can use two extract Omnistudio Data Mappers to help you get data for asynchronous processing of large quotes to contracts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for ​Salesforce Industries Communications, Media, and Energy Fall '20 users only.

These Data Mappers are included in the **clm/asyncQuoteToContract** Omniscript. For details, see [Using the clm/asyncQuoteToContract Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_clm_asyncquotetocontract_omniscript.htm&release=264.0.0&type=5 "This Omniscript creates contracts based on large quotes. Using the Object ID, you pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.").

## ExtractContractRecordTypes Data Mapper

This extract Data Mapper retrieves all the contract record types for the specified Object Id.

## Extract Step

The extract step looks for the contract record types defined as contract for the specified Object Id.

## Output

The output returns the record types for the specified Object Id.

In the **clm/asyncQuoteToContract** Omniscript, this output populates the **Parent Contract Record Type** dropdown menu.

## ExtractGroupQuote Data Mapper

This extract Data Mapper retrieves the quotes and the associated groups for the specified Object Id.

## Extract Step

The extract step looks for parent quote and the associated quotes for the specified Object Id.

![Extract group quote screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/extractgroupquoteextractstep.png)

## Output

The output returns the parent quote and a list of the associated group IDs to exclude for the specified Object Id.

In the **clm/asyncQuoteToContract** Omniscript, this output is available to be passed to an integration procedure.