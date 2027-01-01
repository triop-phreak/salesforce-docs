---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9ec3099a5f417b6cd130326103d41aa3deee84b5835a169faa554a206430431
title: InsClaimItemService:getPayees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insclaimitemservice__getpayees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insclaimitemservice__getpayees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5904980bc15627d5ee20363837cb4a74bf28114f804acf82e51b201c7d8046a7
description: Use this service to return a list of payees for a specified claim.
products:
  - Insurance
release: "264"
---
# InsClaimItemService:getPayees

Use this service to return a list of payees for a specified claim.

Class: `InsClaimItemService`

Method: `getPayees`

## How It Works

1. Takes the `claimId` and retrieves the claim record.
2. Returns a list of payees attached to this claim.
    
    The policy holder for the claim is designated by the field `policyHolder` = `true`.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100803e90">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100803e96">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d100803e90 ">
              <p style="margin-bottom:0;">
                <code>claimId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100803e96 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the claim for which the service will
                return a list of payees.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not use an input JSON.

## Output JSON

The service returns

```
[
    "payees": [
        { 
           "instest03__PayeePartyId__c": "a0x1U000001Uaq1QAC", 
           "instest03__PayeeContactId__c": null, 
           "instest03__PayeeAccountId__c": "0011U00000KtW4fQAF", 
           "instest03__PayeePartyName__c": "VlocityAccount" 
        },{ 
           "instest03__PayeePartyId__c": "a0x1U000001V8VqQAK", 
           "instest03__PayeeContactId__c": "0031U00000MrU1SQAV", 
           "instest03__PayeeAccountId__c": null, 
           "instest03__PayeePartyName__c": "John Doe" 
        },{ 
           "PolicyHolder": true, 
           "instest03__PayeePartyId__c": "a0x1U0000008JWDQA2",             
           "instest03__PayeeContactId__c": "0031U00000CHQCYQA5", 
           "instest03__PayeeAccountId__c": null, 
           "instest03__PayeePartyName__c": "Joan Smith" 
        }
    ]
]
```