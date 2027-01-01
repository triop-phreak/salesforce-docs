---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7662c3914535df16402f1cc41bc3e39205b69190242d81a4b97ac4338f050e9c
title: InsPolicyService:initiateLapseGracePeriod
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__initiatelapsegraceperiod.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__initiatelapsegraceperiod.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaa19ac4b13867611b2ccde4649e9d088d422ac56818929c01c6c06542a9a34d
description: This service initiates a grace period on a policy, lapses a policy, or does nothing to a policy, depending on factors of the policy.
products:
  - Insurance
release: "264"
---
# InsPolicyService:initiateLapseGracePeriod

This service initiates a grace period on a policy, lapses a policy, or does nothing to a policy, depending on factors of the policy.

This service works with the Vlocity Policy (Asset) object, not the Salesforce FSC InsurancePolicy object.

Class: `InsPolicyService`

Method: `inititateLapseGracePeriod`

## How It Works

1. Takes the `assetId` and retrieves the policy.
2. Retrieves the `Status`, `GracePeriodStartDate__c`, `GracePeriodEndDate__c`, and `ExpirationDate__c` values from the policy.
3. If Status = `Active` and the `GracePeriodStartDate__c` is greater than or equal to today:
    
    1. Updates the Status to `Pending Lapse`.
    2. Creates a new transaction on the policy of type `Initiate Grace Period` with effective date = `GracePeriodStartDate__c`.
4. If the Status = `Pending Lapse` and the `GracePeriodEndDate__c` is greater than or equal to today:
    
    1. Updates the Status to `Lapsed`.
    2. Sets the `OriginalExpirationDate__c` of the policy to `ExpirationDate__c`.
    3. Sets the `ExpirationDate__c` of the policy to today.
    4. If the policy has a Billing Account the `BillStatus__c` on the Billing Account is set to `Terminated`. Otherwise, the `BillStatus__c` on the policy is set to `Terminated`.
5. Returns the Id of the created transaction in the `transactionId` field.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208706e207">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d208706e213">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d208706e207 ">
              <p style="margin-bottom:0;">
                <code>assetId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d208706e213 ">
              <p>Required.</p>
              <p>
                <samp class="parmname">%theIdYouAreLookingFor%</samp>
              </p>
              <p style="margin-bottom:0;">The
                Id of the policy to initiate grace period or lapse.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service does not require any input JSON.

## Output JSON

Output JSON includes the following key and its value:

- `transactionId`: Id of transaction record created

```
{
    "transactionId": "a3g5A000000YRPpQAO"
}
```