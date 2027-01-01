---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d37ddbde224abd1893f556de159c6ff260e9c8c8ad0ef73dbe689331962ac3c3
title: InsContractService:createRenewQuotesInBatch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscontractservice__createrenewquotesinbatch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice__createrenewquotesinbatch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 514a7eb344d521f86a359181c3a03419cefb3ebd5701bb3d913c4143f73b186e
description: Use this service to allow you to control how many Apex jobs to initiate, and the number of batches to run per Apex job, for a large number of contract renewals.
products:
  - Insurance
release: "264"
---
# InsContractService:createRenewQuotesInBatch

Use this service to allow you to control how many Apex jobs to initiate, and the number of batches to run per Apex job, for a large number of contract renewals.

Class: `InsContractService`

Method: `createRenewQuotesInBatch`

## How It Works

1. The service takes a list of `contractIds`.
2. The service breaks the list into the desired sub-list contracts and sends that to the renewal Integration Procedure (IP).
3. The IP includes the steps for retrieving contract details, and calls the `createUpdateQuote` service for the creation of the renewal quote.
4. The IP runs the processes within Salesforce limit (maximum five Apex jobs running in parallel).

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87026e96">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87026e102">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d87026e96 ">
              <p style="margin-bottom:0;">
                <code>contractIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87026e102 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">List of Contract Ids for renewal.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d87026e96 ">
              <p style="margin-bottom:0;">
                <code>renewalIPName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87026e102 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Name of Integration Procedure to use for
                renewal of contracts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d87026e96 ">
              <p style="margin-bottom:0;">
                <code>filters</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87026e102 ">
              <p>Filters used to identify contracts to be renewed.</p>
              <p>Comma
                separated fieldName:fieldValue pair.</p>
              <p>Example:
                <code>Status:Awaiting Approval</code>
              </p>
              <p style="margin-bottom:0;">This parameter can be
                supplied as either an option map or input map in the
                OmniScript.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d87026e96 ">
              <p style="margin-bottom:0;">
                <code>jobSize</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87026e102 ">
              <p>Number of contracts to be processed, per asynchronous Apex
                job.</p>
              <p>This parameter determines how many Apex jobs are
                instantiated, given the number of contracts needed to
                renew.</p>
              <p style="margin-bottom:0;">IMPORTANT:
                Salesforce allows a maximum five Apex jobs to run in parallel.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d87026e96 ">
              <p style="margin-bottom:0;">
                <code>batchSize</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87026e102 ">
              <p>Number of contracts to be processed, per batch job.</p>
              <p style="margin-bottom:0;">This
                parameter determines how many batches to run, as per the number of
                contracts needed to process within one job.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not take an input JSON.

## Output JSON

The output JSON below shows the `contractId` processed in each Apex job. This is helpful for debugging purposes.

```
{
 "apexJob2": [
  {
   "contractId": "8001J000000N0SGQA0"
  }
],
"apexJob1": [
  {
   "contractId": "8001J000000N0SGQA0"
  }
 ]
}
```