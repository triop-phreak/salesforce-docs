---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81eefc58c15ed065ac23930636cefec233e3b0c289e5841a154f95a03a92e3d9
title: Multi-Site Update API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_multi_site_update_api_378887.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_multi_site_update_api_378887.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6da3e6350353fd11a34dc3883750e47f986580636e0db7c9e16633c4b0f1ffb
description: "Integration Procedure Name: clm/asyncUpdateContracts"
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Multi-Site Update API

Integration Procedure Name: clm/asyncUpdateContracts

Updates a contract and its child records to a contract and related record. The API uses configurable Integration Procedures and Omnistudio Data Mappers in an asynchronous call for the processing of a large amount of data.

The API takes parameters as a JSON string into an Integration Procedure and updates records using Integration Procedures and Data Mappers. Child records are updated with Batch Actions to start Batch Apex Jobs which in turn call Integration Procedures with more Data Mappers.

The following table describes the key steps in the Integration Procedure:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81829e38">
              <p style="margin-bottom:0;">Step Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81829e43">
              <p style="margin-bottom:0;">Step Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81829e48">
              <p style="margin-bottom:0;">Interface Name</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e38 ">
              <p style="margin-bottom:0;">UpdateParentContract</p>
            </td>
            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e43 ">
              <p style="margin-bottom:0;">Data Mapper Post Action</p>
            </td>
            <td data-label="Interface Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e48 ">
              <p style="margin-bottom:0;">UpdateParentContract</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e38 ">
              <p style="margin-bottom:0;">UpdateAllParentContractLineItems</p>
            </td>
            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e43 ">
              <p style="margin-bottom:0;">Batch Action</p>
            </td>
            <td data-label="Interface Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e48 ">
              <p style="margin-bottom:0;">UpdateAllParentContractLineItems</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e38 ">
              <p style="margin-bottom:0;">UpdateAllSubContractsThenLines</p>
            </td>
            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e43 ">
              <p style="margin-bottom:0;">Batch Action</p>
            </td>
            <td data-label="Interface Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e48 ">
              <p style="margin-bottom:0;">UpdateAllSubContracts</p>
            </td>
          </tr>
        </tbody>
      </table>

## Parameters

To configure, click Preview, and enter values for the following parameters in the Input Parameter pane. you must provide values for all parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81829e117">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d81829e122">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e117 ">
              <p style="margin-bottom:0;">objectId</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e122 ">
              <p style="margin-bottom:0;">Salesforce record ID of the top-level contract to process.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e117 ">
              <p style="margin-bottom:0;">processHierarchy</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e122 ">
              <p style="margin-bottom:0;">Boolean determining whether to update subcontracts.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e117 ">
              <p style="margin-bottom:0;">MasterContractStartDate</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e122 ">
              <p style="margin-bottom:0;">DateTime value for setting the <strong class="uicontrol">Start Date</strong> field
                on the given master contract.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e117 ">
              <p style="margin-bottom:0;">MasterContractTerm</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e122 ">
              <p style="margin-bottom:0;">Integer value for setting the <strong class="uicontrol">Term</strong> field on the
                given master contract.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e117 ">
              <p style="margin-bottom:0;">MasterContractStatus</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e122 ">
              <p style="margin-bottom:0;">String value for setting the <strong class="uicontrol">Status</strong> field on the
                given master contract.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e117 ">
              <p style="margin-bottom:0;">MasterContractLineStartDate</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e122 ">
              <p style="margin-bottom:0;">DateTime value for setting the <strong class="uicontrol">Start Date</strong> field
                on the child contract lines of the master contract.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e117 ">
              <p style="margin-bottom:0;">MasterContractLineEndDate</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e122 ">
              <p style="margin-bottom:0;">DateTime value for setting the <strong class="uicontrol">End Date</strong> field on
                the child contract lines of the master contract.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e117 ">
              <p style="margin-bottom:0;">MasterContractLineStatus</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e122 ">
              <p style="margin-bottom:0;">String value for setting the <strong class="uicontrol">Status</strong> field on the
                child contract lines of the master contract.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e117 ">
              <p style="margin-bottom:0;">SubContractStartDate</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e122 ">
              <p style="margin-bottom:0;">DateTime value for setting the <strong class="uicontrol">Start Date</strong> field
                on the child subcontracts of the given master contract.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e117 ">
              <p style="margin-bottom:0;">SubContractTerm</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e122 ">
              <p style="margin-bottom:0;">Integer value for setting the <strong class="uicontrol">Term</strong> field on the
                child subcontracts of the given master contract.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e117 ">
              <p style="margin-bottom:0;">SubContractStatus</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e122 ">
              <p style="margin-bottom:0;">String value for setting the <strong class="uicontrol">Status</strong> field on the
                child subcontracts of the given master contract.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e117 ">
              <p style="margin-bottom:0;">SubContractLineStartDate</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e122 ">
              <p style="margin-bottom:0;">DateTime value for setting the <strong class="uicontrol">Start Date</strong> field
                on the child contract lines of the subcontracts.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e117 ">
              <p style="margin-bottom:0;">SubContractLineEndDate</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e122 ">
              <p style="margin-bottom:0;">DateTime value for setting the <strong class="uicontrol">End Date</strong> field on
                the child contract lines of the subcontracts.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e117 ">
              <p style="margin-bottom:0;">SubContractLineStatus</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d81829e122 ">
              <p style="margin-bottom:0;">String value for setting the <strong class="uicontrol">Status</strong> field on the
                child contract lines of the subcontracts.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Example

Example of a request:

```
{
    "objectId": "8006g000000iMOR",
    "processHierarchy": "true",
    "MasterContractStartDate": "06/01/2021",
    "MasterContractTerm": "52",
    "MasterContractStatus": "Activated",
    "MasterContractLineStartDate": "06/03/2021",
    "MasterContractLineEndDate": "06/04/2021",
    "MasterContractLineStatus": "Active",
    "SubContractStartDate": "06/07/2021",
    "SubContractTerm": "48",
    "SubContractStatus": "Activated",
    "SubContractLineStartDate": "06/09/2021",
    "SubContractLineEndDate": "06/10/2021",
    "SubContractLineStatus": "Active"
}
```