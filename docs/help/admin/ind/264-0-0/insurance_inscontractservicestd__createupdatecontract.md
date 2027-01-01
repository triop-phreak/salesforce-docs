---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 683f209e76e2ac666058d3c03f29f4f85da88d93234a7708171d7d62240e57bd
title: InsContractServiceStd:createUpdateContract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscontractservicestd__createupdatecontract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservicestd__createupdatecontract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc6b3965dd36c21b64986f98106f11ab8a70c5cac5cd9fb1dc3d95767d6f290c
description: Use this service to create or update a contract for the given quote. ​
products:
  - Insurance
release: "264"
---
# InsContractServiceStd:createUpdateContract

Use this service to create or update a contract for the given quote. ​

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Field Level Security must be enabled for the `Name`, `SourceQuote`, `SourceOpportunity` and `Pricebook` fields of Contract entity.

Class: ​`InsContractServiceStd`​​

Method: `createUpdateContract`

## How It Works

1. This service looks for the `inputKey` value in the product JSON of a quote, which contains the `productConfigurationDetail` map, `additionalFields`​​, `​QuoteId`​​, and ​`AccountId​​`.
2. The `​productConfigurationDetail`​​ contains the data of quote line items of given Quote, which the service uses to create contract group plans.
3. `​​quoteId`​ is ID of the Quote for which the service creates the contract. ​`AccountId​​` is the ID of Account which is linked to the contract. ​
4. Based on `QuoteId`, `AccountId` and additionalFields, the service creates the Contract and populate its fields. Corresponding to this Contract, the service creates an Insurance Contract and populates its fields using `additionalFields` data.
5. If a `contractId` is specified, the service updates the contract.
6. If a `contractId` is not specified, the service creates a new `contractId`.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d216387e155">
              <p style="margin-bottom:0;">Options</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d216387e161">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d216387e155 ">
              <p style="margin-bottom:0;">
                <code>contractId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d216387e161 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Id of the contract.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d216387e155 ">
              <p style="margin-bottom:0;">
                <code>pricebook</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d216387e161 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Name of the pricebook.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d216387e155 ">
              <p style="margin-bottom:0;">
                <code>inputJson</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d216387e161 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">Input JSON of the contract and contract group plans to be created. It has <code>productConfigurationDetail</code>, <code>additionalFields</code>, <code>AccountId</code> and <code>QuoteId</code>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Service Behavior

Understand how different inputs affect the service outputs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d216387e271">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d216387e277">
              <p style="margin-bottom:0;">Output</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d216387e271 ">No <code>contractId</code> and no <code>inputJson</code>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d216387e277 ">The service creates no contract. </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d216387e271 ">No <code>contractId</code> and <code>inputJson</code>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d216387e277 ">The service creates a new Contract, Insurance Contract, and Contract Group Plans. </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d216387e271 "><code>contractId</code> and no <code>inputJson</code> </td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d216387e277 ">The service updates no contract. </td>

          </tr>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d216387e271 "><code>contractId</code> and <code>inputJson</code>
            </td>

            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d216387e277 ">The service updates existing Contract, Insurance Contract, and Contract Group Plans. </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This sample shows a new contract input JSON, where `contractJson` is the input key and `productConfigurationDetail` contains the product JSON:

`{     "productConfigurationDetail": {         "records": [      {           "displaySequence": 0,           "currencySymbol": "$",           "currencyCode": "USD",           "Id": "0QLRO0000009kbn4AA",           "productId": "01tRO000000QnqrYAC",           "Product2Id": "01tRO000000QnqrYAC",           "LineNumber": "00000019",           "CreatedDate": "2022-04-14T08:32:35.000+0000",           "QuoteId": "0Q0RO0000000vtw0AA",           "Price": 1,           "UnitPrice": 1,           "vlocityins6__RecordTypeName__c": "Product",           "vlocityins6__Type__c": "Dental",           "TotalPrice": 1,           "LastModifiedDate": "2022-04-14T08:32:35.000+0000",           "vlocityins6__PricingSource__c": "TotalPremium",           "vlocityins6__ProductName__c": "Dental Standard",           "vlocityins6__TotalAmount__c": 1,           "vlocityins6__ProductChildItemSequence__c": 0,           "needReprice": false,           "vlocityins6__NeedReprice__c": false,           "vlocityins6__RelationshipType__c": "Child",           "quoteLineItemId": "0QLRO0000009kbn4AA",           "productName": "Dental Standard",           "ProductCode": "dentalStandard",           "recordType": "Product",           "lineRecordType": "Product",           "Name": "Dental Standard",           "hasAttributes": true,           "coverageCount": 0,           "hasCoverages": false         },         {           "displaySequence": 0,           "currencySymbol": "$",           "currencyCode": "USD",           "Id": "0QLRO0000009kbs4AA",           "productId": "01tRO000000QnWnYAK",           "Product2Id": "01tRO000000QnWnYAK",           "LineNumber": "00000018",           "CreatedDate": "2022-04-14T08:30:59.000+0000",           "QuoteId": "0Q0RO0000000vtw0AA",           "Price": 7425,           "UnitPrice": 7425,           "vlocityins6__RecordTypeName__c": "Product",           "vlocityins6__Type__c": "Dental",           "TotalPrice": 7425,           "LastModifiedDate": "2022-05-31T02:35:56.000+0000",           "vlocityins6__PricingSource__c": "TotalPremium",           "vlocityins6__ProductName__c": "Dental Premium",           "vlocityins6__TotalAmount__c": 7425,           "vlocityins6__ProductChildItemSequence__c": 0,           "needReprice": false,           "vlocityins6__NeedReprice__c": false,           "vlocityins6__RelationshipType__c": "Child",           "quoteLineItemId": "0QLRO0000009kbs4AA",           "productName": "Dental Premium",           "ProductCode": "dentalPremium",           "recordType": "Product",           "lineRecordType": "Product",           "Name": "Dental Premium",           "hasAttributes": true,           "coverageCount": 0,           "hasCoverages": false         }],         "totalSize": 1              },     "additionalFields" : {       "EnrollmentWaitingPeriod": "30",       "Name": "contractAcc-Group Contract",       "ContractTerm": 12,       "EnrollmentCensusId": "0rfRO00000000WRYAY"     },     "AccountId" : "001RO000003fLhQYAU",     "QuoteId" : "0Q0RO0000001DlH0AU" }`

## Output JSON (when service creates a contract)

When creating a new contract, the `contractId` of the new contract is returned in the output JSON. When updating an existing contract, no output JSON is returned.

`{   "contractId: "0rfRN0000000014YAA",   "errorCode": "INVOKE-200",   "error": "OK" }`

## Output JSON (when service returns an error)

The service returns an empty string if it encounters any exceptions. Also, it returns a list of members with errors. Each list item consists of input member data and errors.

```json
{
  "contractId: "",
  "errors" : "List of errors, if any",
  "errorCode": "INVOKE-200",
  "error": "OK"
}
```