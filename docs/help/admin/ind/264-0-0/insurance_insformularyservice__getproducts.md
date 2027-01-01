---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73f7dfb15be5d82dcd3605fbe4142d25c57b96bd3c7df8eb5281accaac390c5a
title: InsFormularyService:getProducts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insformularyservice__getproducts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insformularyservice__getproducts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1847205384f479b41e62bc95f41cebbda53c89ee0a8e09801bcf58ca2e4254d
description: One of the eligibility rules to retrieve health plans is to ensure that the plan covers the medications that the customer is taking. Use this service to facilitate the process to retrieve eligible products linked to Formularies, which contains medications (drugs) where the customer (accountId) medications are included.
products:
  - Insurance
release: "264"
---
# InsFormularyService:getProducts

One of the eligibility rules to retrieve health plans is to ensure that the plan covers the medications that the customer is taking. Use this service to facilitate the process to retrieve eligible products linked to Formularies, which contains medications (`drugs`) where the customer (`accountId`) medications are included.

Class: `InsFormularyService`

Method: `getProducts`

## How It Works

In the Medicare line of business, the members must know that their current medications are covered by the available plans during the quoting process. The current quoting process for Medicare allows members to create a list of current medications before presenting the eligible plans.

1. To retrieve all prescribed drugs on the ID and the object `ConsumerDrug__c` object, if both accountID and Drugs parameters are passed into the service, the service will use the `accountId`. The input must be either the list of drugs or accountId.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note
    
    Here the account is a Person Account that represents the Consumer or Member.
2. Retrieves all related `FormularyDrug__c` using the list of drugs
3. Retrieves all related `Formulary__c` Ids using the retrieved list of `FormularyDrug__c`.
4. Matches all drugs on the input on the list of FormularyDrug\_\_c. If all the drugs exists on `Formulary__c`, it is considered an eligible `Formulary__c`.
5. Finally, the service returns a list of all products in the `eligibleProducts` JSON output node that are related to all eligible `Formulary__c`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

You can also run filters, based on `FieldNames` and associated values, to further refine results.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125745e147">
              <p style="margin-bottom:0;">
                <code>accountId</code>
              </p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125745e156">
              <p>Person Account Id of the customer.</p>
              <p style="margin-bottom:0;">Must be entered only
                if the list of drugs is not supplied.</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="accountId" class="slds-cell-wrap" style="vertical-align:top;" headers="d125745e147 ">
              <p style="margin-bottom:0;">
                <code>drugs</code>
              </p>
            </td>

            <td data-label="Person Account Id of the customer. Must be entered only if the list of drugs is not supplied." class="slds-cell-wrap" style="vertical-align:top;" headers="d125745e156 ">
              <p>List of Drug Ids</p>
              <p>Optional if <code>accountId</code> is
                not supplied.</p>
              <p style="margin-bottom:0;">So required if accountId is
                supplied?</p>
            </td>

          </tr>
        </tbody>
      </table>

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125745e215">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d125745e221">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d125745e215 ">
              <p style="margin-bottom:0;">
                <code>filters</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d125745e221 ">
              <p>String</p>
              <p>Filters formatted as
                <code>FieldName:Value,</code>delimited by comma. A custom field must
                include namespace.
              </p>
              <p>Example:</p>
              <p style="margin-bottom:0;">ProductCode:PPO,
                ProductType__c:Test</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here is a sample JSON input that uses an `accountId` input:

```
{
  "ContextId": "",
  "timeStamp": "2020-03-25T06:04:15.282Z",
  "userId": "0056g000003cVLZAA2",
  "userName": "ins-test09@vlocity.com",
  "userProfile": "System Administrator",
  "userTimeZone": -420,
  "userCurrencyCode": "USD",
  "sfdcIFrameOrigin": "https://ins-test09-dev-ed--instest09.visualforce.com",
  "sfdcIFrameHost": "web",
  "layout": "lightning",
  "isdtp": "p1",
  "id": "a236g000000NAiRAAW",
  "vlcPersistentComponent": {},
  "accountId": "0016g00000IqoMqAAJ"
}
```

And here's one that uses the `filters` remote option:

```
{
  "ContextId": "",
  "timeStamp": "2020-03-25T06:04:15.282Z",
  "userId": "0056g000003cVLZAA2",
  "userName": "ins-test09@vlocity.com",
  "userProfile": "System Administrator",
  "userTimeZone": -420,
  "userCurrencyCode": "USD",
  "sfdcIFrameOrigin": "https://ins-test09-dev-ed--instest09.visualforce.com",
  "sfdcIFrameHost": "web",
  "layout": "lightning",
  "isdtp": "p1",
  "id": "a236g000000NAiRAAW",
  "vlcPersistentComponent": {},
  "drugs": ["a4D6g000000NFJzEAO","a4D6g000000NFF9EAO"],
  "filters": "ProductCode:SG-HMO-500"
}
```

## Output JSON

Here is a sample output of eligible products:

```
{
  "ContextId": "",
  "timeStamp": "2020-03-25T05:51:55.663Z",
  "userId": "0056g000003cVLZAA2",
  "userName": "ins-test09@vlocity.com",
  "userProfile": "System Administrator",
  "userTimeZone": -420,
  "userCurrencyCode": "USD",
  "sfdcIFrameOrigin": "https://ins-test09-dev-ed--instest09.visualforce.com",
  "sfdcIFrameHost": "web",
  "layout": "lightning",
  "isdtp": "p1",
  "id": "a236g000000NAiRAAW",
  "vlcPersistentComponent": {},
  "accountId": "0016g00000IqoMqAAJ",
  "error": "OK",
  "eligibleProducts": [
    {
      "attributes": {
        "type": "Product2",
        "url": "/services/data/v48.0/sobjects/Product2/01t6g000000RzEbAAK"
      },
      "Id": "01t6g000000RzEbAAK",
      "Name": "HMO 500",
      "ProductCode": "SG-HMO-500",
      "instest09__Type__c": "Medical",
      "instest09__SubType__c": "HMO",
      "instest09__FormularyId__c": "a4L6g000000XCKVEA4",
      "instest09__LineOfBusiness__c": "Group Health",
      "RecordTypeId": "0126g000000NZDOAA4",
      "instest09__FormularyId__r": {
        "attributes": {
          "type": "instest09__Formulary__c",
          "url": "/services/data/v48.0/sobjects/instest09__Formulary__c/a4L6g000000XCKVEA4"
        },
        "Name": "Formulary1",
        "Id": "a4L6g000000XCKVEA4"
      }
    }
  ]
}
```