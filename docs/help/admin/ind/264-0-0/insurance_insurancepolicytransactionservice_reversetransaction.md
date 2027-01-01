---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 578734271c14b8a7846141b7e0f57bc3470626b3f0aafbe119f9ce89136fd3b0
title: InsurancePolicyTransactionService:reverseTransaction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insurancepolicytransactionservice_reversetransaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insurancepolicytransactionservice_reversetransaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b4d32a70e19a1d031745e371576d17f374916be3e24e1f17e6252f716b915cb
description: Use this service to reverse an insurance policy transaction.
products:
  - Insurance
release: "264"
---
# InsurancePolicyTransactionService:reverseTransaction

Use this service to reverse an insurance policy transaction.

This service creates a Reversal transaction for an insurance policy transaction. It also recreates the policy based on a snapshot of the policy from the time the original transaction was created.

Class: `InsurancePolicyTransactionService`

Method: `reverseTransaction`

## How It Works

To reverse an insurance policy transaction, this service:

1. Validates that the given input `Id` is an instance of the `InsurancePolicyTransaction` object.
2. Retrieves the `InsurancePolicyTransaction` record and validates that the transaction to reverse is:
    
    - The policy's latest transaction.
    - Linked to an active (not reversed) policy.
    - Linked to the latest active policy version.
    - Linked to a policy snapshot.
        
        Records linked to a policy snapshot have an attachment named `<policyId>_PolicySnapshot`. Policy snapshots are enabled for services that create transactions, specifically [InsPolicyService:createUpdatePolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createupdatepolicy.htm&release=264.0.0&type=5 "Use this service to create a new insurance policy or to update an existing policy with new information."), [InsPolicyService:createPolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpolicyversion.htm&release=264.0.0&type=5 "Use this service to create a new version of an existing policy, while maintaining the existing policy record as-is."), [InsPolicyService:cancelPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__cancelpolicy.htm&release=264.0.0&type=5 "Use this service to cancel an existing insurance policy."), and [InsPolicyService:createTransaction](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createtransaction.htm&release=264.0.0&type=5 "Use this service to create a transaction on a target policy.").
    - Not a Reversal transaction.
3. Creates a Reversal transaction record with:
    
    - Negative amounts from the original transaction.
    - transactionDate and postDate values based on specified options.
    - Transaction type and name set to Reversal.
    - parentTransactionId equal to the transaction ID of the transaction getting reversed.
    - policyVersionId equal to the policy ID of the snapshot.
4. Sets the status of the current policy and the snapshot policy to Reversed.
5. Recreates the policy based on the snapshot. The service:
    
    - Removes existing IDs so that new records are created when saving.
    - Recreates Payment and Revenue schedules via delete-insert, preserving the original lookup to the transactions.
6. Calls `InsuranceCommissionDataService.reverseCommissions` to create and save a reversal commission for the commission related to the original transaction.

## Inputs

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161800e234">
              <p style="margin-bottom:0;">Input</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161800e240">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e234 ">
              <p style="margin-bottom:0;">
                <code>Id</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e240 ">
              <p style="margin-bottom:0;">The ID of the <code>InsurancePolicyTransaction</code> to reverse. Invalid values generate an error.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Remote Options

All remote options are optional.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161800e293">
              <p style="margin-bottom:0;">Remote Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161800e299">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e293 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e299 ">
              <p style="margin-bottom:0;">Value assigned to reversal transaction's transaction date </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e293 ">
              <p style="margin-bottom:0;">
                <code>postDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e299 ">
              <p style="margin-bottom:0;">Post date for the reversal transaction (Default: <code>effectiveDate</code>) </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e293 ">
              <p style="margin-bottom:0;">
                <code>getDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e299 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper bundle for retrieving the <code>InsurancePolicy</code> and <code>InsurancePolicyTransaction</code> records needed to process the reversal </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e293 ">
              <p style="margin-bottom:0;">
                <code>getCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e299 ">
              <p style="margin-bottom:0;">Class for retrieving <code>InsurancePolicy</code> and <code>InsurancePolicyTransaction</code> records needed to process the reversal (Default: <code>GetPolicyTransactionReversalFields</code>) </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e293 ">
              <p style="margin-bottom:0;">
                <code>postPolicyDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e299 ">
              <p style="margin-bottom:0;">Data Mapper bundle for creating and updating <code>InsurancePolicy</code> records </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e293 ">
              <p style="margin-bottom:0;">
                <code>postPolicyCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e299 ">
              <p style="margin-bottom:0;">Class for creating and updating <code>InsurancePolicy</code> records (Default: <code>PostInsurancePolicy</code>) </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e293 ">
              <p style="margin-bottom:0;">
                <code>postTxnDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e299 ">
              <p style="margin-bottom:0;">Data Mapper bundle for creating and updating <code>InsurancePolicyTransaction</code> records </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e293 ">
              <p style="margin-bottom:0;">
                <code>postTxnCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e299 ">
              <p style="margin-bottom:0;">Class for creating and updating <code>InsurancePolicyTransaction</code> records (Default: <code>PostInsurancePolicyTransaction</code>) </p>
            </td>

          </tr>
        </tbody>
      </table>

## Output

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161800e510">
              <p style="margin-bottom:0;">Output</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161800e516">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e510 ">
              <p style="margin-bottom:0;">
                <code>transactionIdForReversal</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e516 ">
              <p style="margin-bottom:0;">ID of the reversal transaction record. This value matches the input <code>Id</code>. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e510 ">
              <p style="margin-bottom:0;">
                <code>reversalCommissionId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e516 ">
              <p style="margin-bottom:0;"> ID of the reversal commission record </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e510 ">
              <p style="margin-bottom:0;">
                <code>reversedCommissionAmount</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d161800e516 ">
              <p style="margin-bottom:0;"> Amount of the reversed commission</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

Here's how to format input JSON.

```json
{
    "Id": <transaction id>
}
```

Here's how to format options.

```json
{
    "effectiveDate": <Date>,
    "postDate" : <Date>,
    "getCustomClassname" : <String>,
    "postPolicyCustomClassName" : <String>,
    "postTxnCustomClassName" : <String>
}
```

Here's a sample of input.

```json
{
    "Id": "0k9R000000003KjIAI"
}
```

And here's a sample of input options.

```json
{
    "effectiveDate": "4/1/2021",
    "postDate" : "4/5/2021",
    "getCustomClassname" : "GetPolicyTransactionReversalFields",
    "postPolicyCustomClassName" : "PostInsurancePolicy",
    "postTxnCustomClassName" : "PostInsurancePolicyTransaction"
}
```

## Output JSON

Here's the format of output JSON.

```json
{
    "transactionIdForReversal": <transaction id>,
    "reversalCommissionId": <commission id>,
    "reversedCommissionAmount": <Decimal>
}
```

Here's a sample of output.

```json
{
    "transactionIdForReversal": "0k9R000000003KjIAI",
    "reversalCommissionId": "0k9R000000003KjIAI",
    "reversedCommissionAmount": 123.00
}
```