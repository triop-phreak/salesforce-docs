---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5138d85611d921b98034ac1ac74cc273fcce774f939736475ea9e8f069f9eb8e
title: InsContractService:createLargeSizeRenewQuoteInBatch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscontractservice__createlargesizerenewquoteinbatch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice__createlargesizerenewquoteinbatch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e740982e866800462c4c5f681c1f4ce2a9490df9a1449d90d5e7bc88c5b890c
description: Use this service to allow for the control of how many Apex jobs to initiate, and the number of batches to run per Apex job, for contracts with a large number of root line items.
products:
  - Insurance
release: "264"
---
# InsContractService:createLargeSizeRenewQuoteInBatch

Use this service to allow for the control of how many Apex jobs to initiate, and the number of batches to run per Apex job, for contracts with a large number of root line items.

The service breaks down contract line items by the `jobSize` and `batchSize` parameters and then calls the renewal Integration Procedure to generate a new quote.

Class: `InsContractService`

Method: `createLargeSizeRenewQuoteInBatch`

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d276421e69">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d276421e75">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d276421e69 ">
              <p style="margin-bottom:0;">
                <code>contractId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276421e75 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Id of the large contract to be
                renewed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d276421e69 ">
              <p style="margin-bottom:0;">
                <code>renewalIPName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276421e75 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Name of the Integration Procedure that
                retrieves contract detail and creates the renewal quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d276421e69 ">
              <p style="margin-bottom:0;">
                <code>quoteName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276421e75 ">
              <p>New name for renewal quote.</p>
              <p style="margin-bottom:0;">Default = contract
                name.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d276421e69 ">
              <p style="margin-bottom:0;">
                <code>jobSize</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276421e75 ">
              <p>Number of root contract line items, inside the contract, to be
                processed per asynchronous Apex job.</p>
              <p>This parameter determines
                how many Apex jobs are instantiated, given the number of root contract
                line items inside the contract.</p>
              <p style="margin-bottom:0;">IMPORTANT: Salesforce allows a maximum five Apex jobs to run
                in parallel.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d276421e69 ">
              <p style="margin-bottom:0;">
                <code>batchSize</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d276421e75 ">
              <p>Number of root contract line items to be processed, per batch
                job.</p>
              <p style="margin-bottom:0;">This parameter determines how many batches need to run,
                as per the given number of root line items needed to process within one
                job.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not require an input JSON.

## Output JSON

Here is a sample output JSON where `jobSize` = 2.

```
{
"apexJob2": "[{"rootItemIds":["a0t1J00000GkwlYQAR"],"quoteId":"0Q01J000001D9GNSA0","contractId":"8001J000000MzMtQAK"}]",
"apexJob1": "[{"rootItemIds":["a0t1J00000GkwlWQAR"],"quoteId":"0Q01J000001D9GNSA0","contractId":"8001J000000MzMtQAK"},{"rootItemIds":["a0t1J00000GkwlXQAR"],"quoteId":"0Q01J000001D9GNSA0","contractId":"8001J000000MzMtQAK"}]"}  
```