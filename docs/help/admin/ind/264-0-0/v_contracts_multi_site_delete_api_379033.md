---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 071a286346fbdaaa00c0e952e090baf770a5487b17523eac629cdf98cf96d080
title: Multi-Site Delete API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_multi_site_delete_api_379033.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_multi_site_delete_api_379033.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2fdae1ab767b2f068f81e136ab62351349fb3a4db2fb83155199f0975e252a5
description: Deletes the Contract and child records to the Contract and related record. The API uses configurable Integration Procedures and Omnistudio Data Mappers in an asynchronous call for the processing of a large amount of data.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Multi-Site Delete API

Deletes the Contract and child records to the Contract and related record. The API uses configurable Integration Procedures and Omnistudio Data Mappers in an asynchronous call for the processing of a large amount of data.

Integration Procedure Name: clm/asyncDeleteContracts

The API takes a parameter as a JSON string into an Integration Procedure and deletes records using Integration Procedures and Data Mappers. Deleting of children records is done by using Batch Actions to start batch Apex Jobs which call Integration Procedures with more Data Mappers. Deletions start with the child objects (line items), then the subcontracts, and finally the top-level master contract.

The following table describes the key steps in the Integration Procedure:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132180e39">
              <p style="margin-bottom:0;">Step Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132180e44">
              <p style="margin-bottom:0;">Step Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132180e49">
              <p style="margin-bottom:0;">Interface Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132180e54">
              <p style="margin-bottom:0;">Notes</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d132180e39 ">
              <p style="margin-bottom:0;">DeleteAllContractLineItems</p>
            </td>
            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d132180e44 ">
              <p style="margin-bottom:0;">Batch Action</p>
            </td>
            <td data-label="Interface Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d132180e49 ">
              <p style="margin-bottom:0;">DeleteAllContractLineItems</p>
            </td>
            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d132180e54 ">
              <p>You can configure this Integration Procedure: From Vlocity Scheduled
                Jobs, edit the DeleteAllContractLineItems job, which calls the
                <span class="apiname">clm_DeleteAllContractLineItems</span> Integration
                Procedure.
              </p>
              <p style="margin-bottom:0;">After the Batch Action completes, this Integration
                Procedure calls the <span class="apiname">clm_DeleteAllContracts</span> Integration
                Procedure to delete all contracts.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Parameters

To configure, click Preview, and enter values for the following parameter in the Input Parameter pane.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132180e105">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132180e110">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d132180e105 ">
              <p style="margin-bottom:0;">ObjectId</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d132180e110 ">
              <p style="margin-bottom:0;">The Salesforce record ID of the top-level contract to delete the
                records for.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Example

Example of a request.

```
{
    "parentContractId": "8006g000000iMOR"
}
```