---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1243c2ceb6f2692281e281aaa1d5029e577f07b31908dc13b613b5640559fc31
title: Multi-Site Quote to Contract API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_multi_site_quote_to_contract_api_378662.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_multi_site_quote_to_contract_api_378662.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8cca47d1dad93e310cf75a7d0512f3442cadf42c8a026db24367106175a73e76
description: Converts the specified quote and it child records to a contract and related record. The API uses configurable Integration Procedures and Omnistudio Data Mappers in an asynchronous call for the processing of a large amount of data.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Multi-Site Quote to Contract API

Converts the specified quote and it child records to a contract and related record. The API uses configurable Integration Procedures and Omnistudio Data Mappers in an asynchronous call for the processing of a large amount of data.

Integration Procedure Name: clm/asyncQuoteToContract

Using this API has three main scenarios.

- Simple — Straight forward conversion of a Quote and its Line Items to Contract and Line Items.
- Two Level — Given two levels of quotes (parent quote and sub-quotes) with line items beneath the quotes and quote group records grouping everything, the API creates the same structure with the contract, subcontract, and contract group records.
- Flat — Given two levels of quotes (parent quote and sub-quotes) with line items beneath the quotes and quote group records grouping everything, the API creates only the parent contract and all the child records that relate to the parent contract.

The API takes parameters as a JSON string into an Integration Procedure and creates contract records using Data Mappers. Child records are created with Batch Actions that start Batch Apex Jobs which in turn call Integration Procedures with more Data Mappers.

The following table describes the key steps in the Integration Procedure:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52798e68">
              <p style="margin-bottom:0;">Step Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52798e73">
              <p style="margin-bottom:0;">Step Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52798e78">
              <p style="margin-bottom:0;">Interface Name</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e68 ">
              <p style="margin-bottom:0;">QueryParentQuote</p>
            </td>
            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e73 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action</p>
            </td>
            <td data-label="Interface Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e78 ">
              <p style="margin-bottom:0;">QueryParentQuote</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e68 ">
              <p style="margin-bottom:0;">CreateParentContract</p>
            </td>
            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e73 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action</p>
            </td>
            <td data-label="Interface Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e78 ">
              <p style="margin-bottom:0;">CreateParentContract</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e68 ">
              <p style="margin-bottom:0;">CreateParentContractVersion</p>
            </td>
            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e73 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action</p>
            </td>
            <td data-label="Interface Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e78 ">
              <p style="margin-bottom:0;">CreateContractVersion</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e68 ">
              <p style="margin-bottom:0;">ConvertGroupsToExclude</p>
            </td>
            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e73 ">
              <p style="margin-bottom:0;">Remote Action</p>
            </td>
            <td data-label="Interface Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e78 ">
              <p>Class: ClmAppHandler</p>
              <p style="margin-bottom:0;">Method:
                getConvertedGroupsToExclude</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e68 ">
              <p style="margin-bottom:0;">QuerySubQuotes</p>
            </td>
            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e73 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action</p>
            </td>
            <td data-label="Interface Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e78 ">
              <p style="margin-bottom:0;">QuerySubQuotes</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e68 ">
              <p style="margin-bottom:0;">CreateSubContracts</p>
            </td>
            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e73 ">
              <p style="margin-bottom:0;">Data Mapper Post Action</p>
            </td>
            <td data-label="Interface Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e78 ">
              <p style="margin-bottom:0;">CreateSubContracts</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e68 ">
              <p style="margin-bottom:0;">CreateSubContractVersions</p>
            </td>
            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e73 ">
              <p style="margin-bottom:0;">Data Mapper Post Action</p>
            </td>
            <td data-label="Interface Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e78 ">
              <p style="margin-bottom:0;">CreateSubContractVersions</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e68 ">
              <p style="margin-bottom:0;">SetQuoteLineItemFieldsToQuery</p>
            </td>
            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e73 ">
              <p style="margin-bottom:0;">Set Values</p>
            </td>
            <td data-label="Interface Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e78 ">
              <p style="margin-bottom:0;">(none)</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e68 ">
              <p style="margin-bottom:0;">CreateParentChildObjects</p>
            </td>
            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e73 ">
              <p>Remote Action</p>
              <p style="margin-bottom:0;">This step calls the
                <span class="apiname">clm_CreateParentContractChildObjects</span> Integration
                Procedure for creating line item records. It also calls the
                <span class="apiname">clm_CreateContractDiscounts</span> Integration Procedure for
                creating discount records.
              </p>
            </td>
            <td data-label="Interface Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e78 ">
              <p>Class: CreateContractChildObjectsBatch</p>
              <p style="margin-bottom:0;">Method:
                processParentChildren</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e68 ">
              <p style="margin-bottom:0;">CreateSubChildObjects</p>
            </td>
            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e73 ">
              <p>Remote Action</p>
              <p style="margin-bottom:0;">This step calls the
                <span class="apiname">clm_CreateSubContractChildObjects</span> Integration
                Procedure for creating line item records. It also calls the
                <span class="apiname">clm_CreateContractDiscounts</span> Integration Procedure for
                creating discount records.
              </p>
            </td>
            <td data-label="Interface Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e78 ">
              <p>Class: CreateContractChildObjectsBatch</p>
              <p style="margin-bottom:0;">Method:
                processSubChildren</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Step Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e68 ">
              <p style="margin-bottom:0;">ResponseAction</p>
            </td>
            <td data-label="Step Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e73 ">
              <p style="margin-bottom:0;">Response Action</p>
            </td>
            <td data-label="Interface Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e78 ">
              <p style="margin-bottom:0;">(none)</p>
            </td>
          </tr>
        </tbody>
      </table>

## Parameters

To configure, click Preview, and enter values for the following parameters in the Input Parameter pane.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52798e302">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52798e307">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e302 ">
              <p style="margin-bottom:0;">ObjectId</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e307 ">
              <p style="margin-bottom:0;">Salesforce record ID of the quote to process.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e302 ">
              <p style="margin-bottom:0;">processSubQuotes</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e307 ">
              <p style="margin-bottom:0;">Boolean designating whether to create sub-quote records.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e302 ">
              <p style="margin-bottom:0;">contractHierarchyType</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e307 ">
              <p>ENUM designating the structure to create:</p>
              <ul>
                <li>
                  <p>Flat — Creates only the top level contract, subcontract line items
                    and relates all subcontract line items to the top-level contract.</p>
                </li>
                <li>
                  <p>Two Level — Creates the top level contract, all subcontracts
                    relating to the top level contract and subcontract line items relating
                    to the corresponding subcontracts.</p>
                </li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e302 ">
              <p style="margin-bottom:0;">ParentContractStartDate</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e307 ">
              <p style="margin-bottom:0;">Date string for setting the <strong class="uicontrol">Start Date</strong> field on
                the Parent contract. The string must have the format of
                MM/DD/YYYY.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e302 ">
              <p style="margin-bottom:0;">SubContractStartDate</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e307 ">
              <p style="margin-bottom:0;">Date string for setting the <strong class="uicontrol">Start Date</strong> field on
                all of the subcontracts. The string must have the format of
                MM/DD/YYYY.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e302 ">
              <p style="margin-bottom:0;">ParentContractTerm</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e307 ">
              <p style="margin-bottom:0;">Integer for setting the <strong class="uicontrol">Term</strong> field on the top
                level contract.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e302 ">
              <p style="margin-bottom:0;">SubContractTerm</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e307 ">
              <p style="margin-bottom:0;">Integer for setting the <strong class="uicontrol">Term</strong> field on all the
                sub-level contracts.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e302 ">
              <p style="margin-bottom:0;">ParentContractRecordType</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e307 ">
              <p style="margin-bottom:0;">String of the contract record type developer name that is to be used
                for the top level contract.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e302 ">
              <p style="margin-bottom:0;">SubContractRecordType</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e307 ">
              <p style="margin-bottom:0;">String of the contract record type developer name that is to be used
                for the sub-level contracts.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e302 ">
              <p style="margin-bottom:0;">isFrameAgreementParent</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e307 ">
              <p style="margin-bottom:0;">Boolean representing whether to process the top-level contract as a
                frame agreement. If true, discount records are created and the <strong class="uicontrol">Is
                  Frame Contract</strong> field is set on the top level
                contract.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e302 ">
              <p style="margin-bottom:0;">isFrameAgreementSub</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e307 ">
              <p style="margin-bottom:0;">Boolean representing whether to process the sub-level contracts as a
                frame agreement. If true, discount records are created and the <strong class="uicontrol">Is
                  Frame Contract</strong> field is set on the sub-level
                contracts.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e302 ">
              <p style="margin-bottom:0;">autoGenerateParent</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e307 ">
              <p style="margin-bottom:0;">Boolean representing whether to generate documents for the top level
                contract after it is created.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e302 ">
              <p style="margin-bottom:0;">autoGenerateSub</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e307 ">
              <p style="margin-bottom:0;">Boolean representing whether to generate documents for the sub-level
                contracts after all contracts are created.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e302 ">
              <p style="margin-bottom:0;">groupsToExclude</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e307 ">
              <p style="margin-bottom:0;">String in CSV format of quote group IDs not to process.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e302 ">
              <p style="margin-bottom:0;">groupsToExcludeList</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52798e307 ">
              <p style="margin-bottom:0;">List of objects containing the string “Id” as the key and value is the
                Salesforce ID.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Example

Example of a request:

```
{
    "Id": "0Q06g000000XxchCAC",
    "processSubQuotes": "true",
    "contractHierarchyType": "Two Level",
    "ParentContractStartDate": "5/28/2020",
    "SubContractStartDate": "5/29/2020",
    "ParentContractTerm": "12",
    "SubContractTerm": "6",
    "SubContractRecordType": "0126g000000nkQ7AAI",
    "ParentContractRecordType": "0126g000000nkQ2AAI",
    "isFrameAgreementParent": "true",
    "isFrameAgreementSub": "true",
    "autoGenerateParent": "false",
    "autoGenerateSub": "false",
    "groupsToExcludeList": [
        {
            "Id": "a4H6g000000TmADEA0",
            "Id": "a4H6g000000TmADEB0"
        }
    ]
}
```

Example of output:

```
{ParentContractId=8006g000000iNCaAAM}
```