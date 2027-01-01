---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7beb32fd495dde48b368535da6517c52724a0a15aac6c2492d162690ea3b3d1c
title: InsQuoteService:getAccountQuotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insquoteservice__getaccountquotes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservice__getaccountquotes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6776d7cd1eb0f8883de6f088897a64297b628ae7b705c247d6adbe473c5ff392
description: Use this service to retrieve quote records associated with an accountId.
products:
  - Insurance
release: "264"
---
# InsQuoteService:getAccountQuotes

Use this service to retrieve quote records associated with an `accountId`.

Class: InsQuoteService

Method: getAccountQuotes

## Description

This service is intended for Experience Site users who don’t have access to quotes and the default quote list.

## How It Works

1. If the user is an authenticated Experience Site User:
    
    1. The service decrypts the provided `accountId`. If the `accountId` provided is not encrypted and can't be decrypted, the service throws an exception.
    2. The service decrypts the provided `accountId`. If the `accountId` provided is not encrypted and can't be decrypted, the service throws an exception.
    3. The quote fields returned are based on the **QuoteDetail** field set and exclude the fields not in **CustomerCommunityFLSCheckFields**. `ObjectIds` are encrypted.
2. If the user is a Guest User, an **IllegalArgumentException** error message displays: "Method `getAccountQuotes` is not supported for Guest User."
3. For other user types:
    
    1. The service queries for quotes where `Quote.AccountId` = <`accountId`\> LIMIT 10000.
    2. The quote fields returned are based on the **QuoteDetail** field set.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26574e162">
              <p style="margin-bottom:0;">Remote Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26574e168">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d26574e162 ">
              <p style="margin-bottom:0;">
                <code>accountId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d26574e168 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The <code>AccountId</code>, or the encrypted
                <code>AccountId</code> if the request is for a customer or guest
                user.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't take an input JSON.

## Output JSON

The service returns a quote list in the output JSON.

```json
{
  "error": "OK",
  "quoteList": [
    {
      "Id": "cfqsBqZvLizhq97-3uhwCPPAdOk2JUvR7WoUHsuSMUw.R0wt7dIpwjaoYN46iO6-5vtTWy2JMfMxHEHlWnOc9NYQTYXsaUa7wKM9_rVBSZgR",
      "<namespace>__TotalFeeAmount__c": 0,
      "<namespace>__TotalTaxAmount__c": 0,
      "<namespace>__TotalAmount__c": 20,
      "<namespace>__GroupCensusId__c": "a4f5w000000yIixAAE",
      "<namespace>__Type__c": "New Business",
      "<namespace>__RecordTypeName__c": "Quote",
      "<namespace>__RatingType__c": "Composite",
      "<namespace>__RootItemTotal__c": 20,
      "AccountId": "8SjtZ9HRDSZwNMblhy1VZKjj5J20HJXhYAQ75iwd_Ns.GC1PAoy2IUb1uvWCth0ycEVvgP_iWUgOTA1O9uqTJIos70elovNXQV5DWlpc9I4T",
      "<namespace>__TotalPremiumforTerm__c": 20,
      "<namespace>__TotalSumInsured__c": 0,
      "<namespace>__Term__c": "Annual",
      "<namespace>__TotalTaxTermDifference__c": 0,
      "<namespace>__TotalPremiumTermDifference__c": 20,
      "<namespace>__TotalFeeTermDifference__c": 0,
      "<namespace>__TotalAmountTermDifference__c": 20,
      "<namespace>__EndDate__c": "2022-04-15",
      "<namespace>__EffectiveDate__c": "2021-04-16",
      "<namespace>__DaysRemaining__c": 365
    }
  ]
}
```