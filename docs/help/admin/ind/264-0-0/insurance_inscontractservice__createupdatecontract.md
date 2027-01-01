---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76bd6b5581bbf131fdbaaf4fe07ed6f9693228d246e5ab6af2ae769e95a934f5
title: InsContractService:createUpdateContract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscontractservice__createupdatecontract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservice__createupdatecontract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e219fc08cb899a39905299dd2da17836012085795559da073f1d09b57d66517
description: Use this service to create or update a contract using the output of the InsQuoteService:getQuoteDetail service.
products:
  - Insurance
release: "264"
---
# InsContractService:createUpdateContract

Use this service to create or update a contract using the output of the `InsQuoteService:getQuoteDetail` service.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important From Winter '23 onward, we have [InsContractServiceStd:createUpdateContract](https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservicestd__createupdatecontract.htm&release=264.0.0&type=5 "Use this service to create or update a contract for the given quote. ​") service enabled to work with Salesforce Standard Data Model for Financial Services Cloud and Health Cloud. Existing customers can continue to use this service, but no further enhancements will be provided in the Insurance Managed Package.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The same quote used to create the contract is also used in the update.

The service is typically used to add replacement products to an existing contract, for small groups.

Class: `InsContractService`

Method: `createUpdateContract`

## How It Works

1. This service looks for the `inputKey` value in the product JSON of a quote, which also contains the `productConfigurationDetail` map.
2. If a `contractId` is specified, the contract is updated using the output of the `getContractDetails` service as its input.
3. If a `contractId` is not specified, a new `contractId` is created.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d347406e128">
              <p style="margin-bottom:0;">Options</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d347406e134">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d347406e128 ">
              <p style="margin-bottom:0;">
                <code>contractId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d347406e134 ">
              <p style="margin-bottom:0;">Id of target contract.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Options" class="slds-cell-wrap" style="vertical-align:top;" headers="d347406e128 ">
              <p style="margin-bottom:0;">
                <code>pricebook</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d347406e134 ">
              <p>Optional.</p>
              <p>The name of the pricebook to use on the
                created or updated contract.</p>
              <p style="margin-bottom:0;">If you don't provide a value, the
                service defaults to <code>Standard</code>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

When creating a new contract, the input JSON is similar to the output of the `InsQuoteService:getQuoteDetail` service. When updating an existing contract, the input JSON remains the same.

This sample shows a new contract input JSON, where `contractJson` is the input key and `productConfigurationDetail` contains the product JSON returned via `InsQuoteService:getQuoteDetail`:

`{   "productConfigurationDetail": {     "records": [...]     "totalSize": 1   },   "insuredItems": {     "Driver": [{         "instanceKey": "Joan Smith",         "isPrimary": false,         "isParent": false,         "LN": "Smith",         "AGE": 20,         "FN": "Joan",         "GENDER": "Female",         "FirstName": "Joan",         "LastName": "Smith"       },       {         ...       }     ],     "Auto": [{         "instanceKey": "2015 Lexus LX250",         "autoAntiTheft": true,         "est_annual_mileage": "1-10000",         "autoLicNum": "Lexus",         "autoModel": "LX250",         "autoYear": 2015,         "BodyClass": "Sedan/Saloon",         "VehicleType": "PASSENGER CAR",         "isPrimary": true         "isParent": false,       },       {         ...       }     ]   },   "quoteDetail": {     "attributes": {       "type": "Quote",       "url": "/services/data/v43.0/sobjects/Quote/0Q01I000000qeWLSAY"     },     "ins_daily4__EffectiveDate__c": "2018-07-27",     "ins_daily4__TotalSumInsured__c": 0,     "AccountId": "0011I00000QknfjQAB",     "ins_daily4__RootItemTotal__c": 0,     "Id": "0Q01I000000qeWLSAY"   },   "error": "OK" }`

## Output JSON

When creating a new contract, the contractId of the new contract is returned in the output JSON ('{"`contractId`": "`idOfNewContract`"}'), as shown below. When updating an existing contract, no output JSON is returned.

`[{ 	'Name': 'Current Product' }, { 	'Name': 'Replacement Product', 	'isReplacementProduct': true }]`