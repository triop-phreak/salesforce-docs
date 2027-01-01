---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9714729025ba14e027baa148346e63ed503c8ff1e52a64f3fe294b8e55825f3
title: Large Quotes to Contracts Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_large_quotes_to_contracts_overview_378365.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_large_quotes_to_contracts_overview_378365.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4951667b4305aa203c38575b46bb4106c5c4bc4c4a8c00edb62c388e342d508
description: When you have large quotes with several lines or a large quote with several child quotes, you can asynchronously create contracts for those quotes.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Large Quotes to Contracts Overview

When you have large quotes with several lines or a large quote with several child quotes, you can asynchronously create contracts for those quotes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for ​Salesforce Industries Communications, Media, and Energy Fall '20 users only.

Depending on your business need, CLM can create a single contract or a parent contract with child contracts under it.

See the following examples.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

example

Parent Contract Created From a Large Quote

Acme Energy has a large quote to provide electricity with two groups of quotes that each has service point quotes. Those service point quotes have several line items. Acme Energy does not need to retain contracts at the service point level, so you create one single contract that contains all the line items (for all service points together.

![Large quotes to contracts diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/hierarchyparentcontract.png)

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

example

Hierarchy Contract Created From a Large Quote

Acme Telco has a large quote for cell phones with two groups that each have service point quotes under it that represent individual subscribers with customized line items, such as more data or music. When CLM creates the parent contract, Acme Telco wants to make sure that those individuals still have separate contracts with their own line items. So, you create one parent contract that contains a hierarchy of subcontracts for the subscribers.

![Hierarchy parent contract screenshot](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/hierarchyparentcontract2.png)

## Configuration for Contracts From Large Quotes

To create your own configuration for large quotes, you can use the following APIs, Omnistudio Data Mappers, and sample Omniscript:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48228e85">
              <p style="margin-bottom:0;">Element</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48228e90">
              <p style="margin-bottom:0;">Description</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d48228e95">
              <p style="margin-bottom:0;">More Details</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e85 ">
              <p style="margin-bottom:0;">Async Multi-Site Quote to Contract API</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e90 ">
              <p style="margin-bottom:0;">Converts a quote and child records to a contract and its related records
                for the specified ObjectId. Included in the
                <strong class="uicontrol">clm/asyncQuoteToContract</strong> Integration
                Procedure.
              </p>
            </td>
            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e95 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_multi_site_quote_to_contract_api_378662.htm&amp;release=264.0.0&amp;type=5" title="Converts the specified quote and it child records to a contract and related record. The API uses configurable Integration Procedures and Omnistudio Data Mappers in an asynchronous call for the processing of a large amount of data.">Multi-Site Quote to Contract API</a>
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e85 ">
              <p style="margin-bottom:0;">Multi-Site Update API</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e90 ">
              <p style="margin-bottom:0;">Updates a contract and its child records for the specified ObjectId.
                Included in the <strong class="uicontrol">clm/asyncUpdateContracts</strong> Integration
                Procedure.</p>
            </td>
            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e95 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_multi_site_update_api_378887.htm&amp;release=264.0.0&amp;type=5" title="Integration Procedure Name: clm/asyncUpdateContracts">Multi-Site Update API</a>
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e85 ">
              <p style="margin-bottom:0;">Multi-Site Delete API</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e90 ">
              <p style="margin-bottom:0;">Deletes a contract and its child records for the specified ObjectId.
                Included in the <strong class="uicontrol">clm/asyncDeleteContracts</strong> Integration
                Procedure.</p>
            </td>
            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e95 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_multi_site_delete_api_379033.htm&amp;release=264.0.0&amp;type=5" title="Deletes the Contract and child records to the Contract and related record. The API uses configurable Integration Procedures and Omnistudio Data Mappers in an asynchronous call for the processing of a large amount of data.">Multi-Site Delete API</a>
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e85 ">
              <p style="margin-bottom:0;">ExtractContractRecordTypes Data Mapper</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e90 ">
              <p style="margin-bottom:0;">Retrieves all the contract record types for the specified ObjectId.
                Included in the <strong class="uicontrol">clm/asyncQuoteToContract</strong>
                Omniscript.</p>
            </td>
            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e95 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_async_quote_to_contract_dataraptors_379095.htm&amp;release=264.0.0&amp;type=5" title="You can use two extract Omnistudio Data Mappers to help you get data for asynchronous processing of large quotes to contracts.">Using the Async Quote To Contract Data Mappers</a>
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e85 ">
              <p style="margin-bottom:0;">ExtractGroupQuot Data Mapper</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e90 ">
              <p style="margin-bottom:0;">Retrieves the quotes and the associated groups for the specified
                ObjectId. Included in the <strong class="uicontrol">clm/asyncQuoteToContract</strong>
                Omniscript.</p>
            </td>
            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e95 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_async_quote_to_contract_dataraptors_379095.htm&amp;release=264.0.0&amp;type=5" title="You can use two extract Omnistudio Data Mappers to help you get data for asynchronous processing of large quotes to contracts.">Using the Async Quote To Contract Data Mappers</a>
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e85 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">clm/asyncQuoteToContract</strong> Omniscript
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e90 ">
              <p style="margin-bottom:0;">Sample Omniscript that you can use to asynchronously create a group
                contract from a large quote.</p>
            </td>
            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d48228e95 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_clm_asyncquotetocontract_omniscript.htm&amp;release=264.0.0&amp;type=5" title="This Omniscript creates contracts based on large quotes. Using the Object ID, you pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.">Using the
                  clm/asyncQuoteToContract Omniscript</a>
              </p>
            </td>
          </tr>
        </tbody>
      </table>

## Workflow Example

For an example of a workflow that uses APIs, Data Mappers, and the **clm/asyncQuoteToContract** Omniscript, see [Create Contracts From Large Quotes](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_contracts_from_large_quotes_378458.htm&release=264.0.0&type=5 "Create contracts asynchronously based on large quotes by completing the following procedure.").

- **[Create Contracts From Large Quotes](https://help.salesforce.com/s/articleView?id=ind.v_contracts_create_contracts_from_large_quotes_378458.htm&release=264.0.0&type=5)**  
    Create contracts asynchronously based on large quotes by completing the following procedure.
- **[Using the clm/asyncQuoteToContract Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_clm_asyncquotetocontract_omniscript.htm&release=264.0.0&type=5)**  
    This Omniscript creates contracts based on large quotes. Using the Object ID, you pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.
- **[Set Up Email Notification for Large Quote Creation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_email_notification_for_large_quote_creation_378623.htm&release=264.0.0&type=5)**  
    To receive an email notification when CLM finishes creating your large quotes, you can create a trigger.
- **[Multi-Site Quote to Contract API](https://help.salesforce.com/s/articleView?id=ind.v_contracts_multi_site_quote_to_contract_api_378662.htm&release=264.0.0&type=5)**  
    Converts the specified quote and it child records to a contract and related record. The API uses configurable Integration Procedures and Omnistudio Data Mappers in an asynchronous call for the processing of a large amount of data.
- **[Multi-Site Update API](https://help.salesforce.com/s/articleView?id=ind.v_contracts_multi_site_update_api_378887.htm&release=264.0.0&type=5)**  
    Integration Procedure Name: clm/asyncUpdateContracts
- **[Multi-Site Delete API](https://help.salesforce.com/s/articleView?id=ind.v_contracts_multi_site_delete_api_379033.htm&release=264.0.0&type=5)**  
    Deletes the Contract and child records to the Contract and related record. The API uses configurable Integration Procedures and Omnistudio Data Mappers in an asynchronous call for the processing of a large amount of data.
- **[Using the Async Quote To Contract Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_async_quote_to_contract_dataraptors_379095.htm&release=264.0.0&type=5)**  
    You can use two extract Omnistudio Data Mappers to help you get data for asynchronous processing of large quotes to contracts.