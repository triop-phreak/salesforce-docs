---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26bcd2e3a47dc047aee97d418544d5b7a614162331a8be678a6d8c087c545a03
title: InsPolicyService:createOutOfSequencePolicyVersion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__createoutofsequencepolicyversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createoutofsequencepolicyversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f0bdcc2d94b182bb603482084cf6b7c05e0dc1b7b78768f6941c586812acd28
description: Use this service to initiate an out-of-sequence endorsement for a given policy.
products:
  - Insurance
release: "264"
---
# InsPolicyService:createOutOfSequencePolicyVersion

Use this service to initiate an out-of-sequence endorsement for a given policy.

Class: `InsPolicyService`

Method: `createOutOfSequencePolicyVersion`

The service creates these transactions for an out-of-sequence endorsement:

- Out-of-Sequence Changed/Endorsed: Total change in premium for the policy year as a result of endorsement. In case multi-term policies are impacted, the transaction is created for each term.
- Out-of-Sequence Endorsement: The premium adjustment for the payment schedule when the endorsement is performed. It is only for the current term. The payment schedule entry date is the current date or date of operation when out-of-sequence is effective between a past date and the current date. For a future date, the payment schedule entry date is the effective date of out-of-sequence endorsement.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important The Reference Policy Number must be populated on all policy versions across terms.

## How It Works

1. The service takes the `policyId` of the current policy, the effective date for the out-of-sequence endorsement, and the JSON specified by the `inputKey`.
2. If `createTransaction` is `true`, the service creates an out-of-sequence transaction of the type `Out-of-Sequence Changed/Endorsed` and the transaction details.
3. If `includePaymentSchedule` is `true`, the service generates or updates payment schedules and payment schedule entry details. The calculation is performed based on values selected for corresponding `paymentCalculationMethod` and `paymentFrequency` options. The payment schedule follows the existing payment schedule rules:
    
    - Only future-dated unpaid payment schedules are updated.
    - Past payment schedules, paid or unpaid, are never updated.
    - Any adjustments for the past-dated payment and paid payment schedule are included in the Out-of-Sequence Endorsement transaction.
4. The service updates the value of the `IsPolicyEditLocked` field to `true` on the related insurance policy versions. All the policy versions are locked until the out-of-sequence endorsement transaction is complete.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The service additionally supports out-of-sequence endorsements where the original policy version has a duration of less than 365 days, or less than 366 days in a leap year. See [Considerations and Limitations for Insurance Policies](https://help.salesforce.com/s/articleview?id=ind.insurance_considerations_and_limitations_for_insurance_policies.htm&type=5).

## Support for Custom Fields

- Store the custom fields of the Insurance Policy object in the OutOfSequenceEndorsementCustomFields field set.
- Populate the custom fields as key/value pairs in the `additionalFields` section. See [Input JSON](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createoutofsequencepolicyversion.htm&release=264.0.0&type=5).
- Use this OutOfSequenceEndorsementCustomFields field set to copy custom data from the canceled to new policy versions during an out-of-sequence endorsement.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d379110e210">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d379110e216">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e210 ">
              <code>policyId</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e216 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The ID of an existing policy that the service updates based on new or updated information.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e210 ">
              <code>createContactForParticipants</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e216 ">
              <p>Optional.</p>
              <p id="insurance_inspolicyservice__createoutofsequencepolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm1883317875117686"><a name="insurance_inspolicyservice__createoutofsequencepolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm1883317875117686"><!-- --></a><code>true</code> or <code>false</code></p>
              <p id="insurance_inspolicyservice__createoutofsequencepolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm1883317875145284"><a name="insurance_inspolicyservice__createoutofsequencepolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm1883317875145284"><!-- --></a>Defaults to <code>true</code>.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createoutofsequencepolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm1883317875180850"><a name="insurance_inspolicyservice__createoutofsequencepolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm1883317875180850"><!-- --></a>If <code>false</code>, the service doesn't create contact records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e210 ">
              <code>createInsuredItemsRelationships</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e216 ">
              <p>Optional.</p>
              <p><code>true</code> or <code>false</code></p>
              <p>If this option is <code>true</code>, specify a list of <code>instanceKey</code> &gt; <code>parentInstanceKey</code> relationships between insured items.</p>
              <p style="margin-bottom:0;">This option supports parent &gt; child and parent &gt; child &gt; grandchild insured item relationships.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e210 ">
              <code>createTransaction</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e216 ">
              <p>Optional.</p>
              <p><code>true </code>or <code>false</code></p>
              <p>Defaults to <code>false</code>.</p>
              <p style="margin-bottom:0;">If <code>true</code>, the service creates a transaction.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e210 ">
              <code>effectiveDate</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e216 ">
              <p>Required. </p>
              <p><code>"YYYY-MM-DD HH:MM:SS"</code> or <code>%OmniScriptDataElement%</code></p>
              <p style="margin-bottom:0;">The date from when out-of-sequence endorsement changes apply. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e210 ">
              <code>includePaymentSchedule</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e216 ">
              <p>Optional.</p>
              <p><code>true</code> if the payment schedule is created or updated for the policy.</p>
              <p style="margin-bottom:0;">Default is <code>false</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e210 ">
              <code>inputKey</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e216 ">
              <p>Required.</p>
              <p>
                <code>%theJSONyouneed%</code>
              </p>
              <p>A JSON with necessary inputs to create or update a policy. You can specify either of these values:</p>
              <ul>
                <li>
                  <p>
                    <code>postDataCustomClassName</code>
                  </p>
                </li>

                <li>
                  <p><code>postDataDRBundleName</code></p>If you don't specify one of these options, the value defaults to <code>postDataCustomClassName</code>.
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e210 ">
              <code>paymentCalculationMethod</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e216 ">Required if <code>includePaymentSchedule</code> is true. This option overrides the policy's premium calculation method value.</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e210 ">
              <code>paymentFrequency</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e216 ">Required if <code>includePaymentSchedule</code> is true. This option overrides the policy's premium frequency value.</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e210 ">
              <code>paymentType</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e216 ">Required if <code>includePaymentSchedule</code> is true. This option overrides the policy's premium payment type value.</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e210 ">
              <code>postDataCustomClassName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e216 ">
              <p>Optional.</p>
              <p>The name of the custom class the service uses to save the new policy version.</p>
              <p>You must specify either this option or <code>postDataDRBundleName</code>.</p>
              <p style="margin-bottom:0;">The default value is <strong class="uicontrol">PostInsurancePolicy</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e210 ">
              <code>postDataDRBundleName</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e216 ">
              <p>Optional.</p>
              <p>The name of the Omnistudio Data Mapper the service uses to save the new policy version.</p>
              <p>You must specify either this option or <code>postDataCustomClassName</code>.</p>
              <ul>
                <li>
                  <p>If you don't specify either, the service uses the default value for <code>postDataCustomClassName</code>.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e210 ">
              <code>transactionType</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e216 ">
              <p>Optional. </p>
              <p style="margin-bottom:0;">If no value is provided for <code>transactionType</code>, it defaults to <code>Out-of-Sequence Changed/Endorsed</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e210 ">
              <code>term</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d379110e216 ">
              <p>The term of the policy that the service creates. </p>
              <p style="margin-bottom:0;">InsPolicyService:createOutOfSequencePolicyVersion supports only annual policy terms.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

The service looks for the `inputKey` specified within the product JSON. Here's the sample input JSON:

```json
"newPolicyJSON": {
  "accountId": "001f400000RrQSrAAN",
  "term": "Annual",
  "productConfigurationDetail": {
    ...
  },
  "insuredItems": {
    ...
  },
  "additionalFields": {
    "vlocity_ins__Type__c": "AUTO",
  },
}
```

Here's the sample options JSON:

```json
{
   
    "effectiveDate": "2023-03-01",
    "inputKey": "quotepolicyJson",
    "policyId": "0YT3t000000uUz6GAE",
    "includePaymentSchedule": true,
    "createTransaction": true,
    "paymentFrequency": "Monthly",
    "paymentCalculationMethod": "Modal"
  }
```

## Output JSON

Here's the sample output JSON when the service initiates an out-of-sequence endorsement and successfully generates the job ID:

```json
 {
"jobId": "7073t0000BNGivxAQD",
"errorCode": "INVOKE-200",
 "error": "OK"
}
```

Here's the sample output JSON when the service returns an error:

```json
{
"errorCode": "ERROR-CODE",
"error": "error message"
}
```