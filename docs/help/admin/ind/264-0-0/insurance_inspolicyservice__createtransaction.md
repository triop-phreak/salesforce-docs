---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6575083af008d4d8de2a76ed4130723fe9bc7954c8b14c1968681cec1bc2d096
title: InsPolicyService:createTransaction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__createtransaction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createtransaction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d80b02f98f9713eb5ec64662538293d2fdb3006c8c7d297ce13730f999391a8b
description: Use this service to create a transaction on a target policy.
products:
  - Insurance
release: "264"
---
# InsPolicyService:createTransaction

Use this service to create a transaction on a target policy.

Class: `InsPolicyService`

Method: `createTransaction`

This service lets you maintain policy values and track policy activity.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

This service works with the Salesforce Financial Services Cloud.

## How It Works

1. The service takes the `assetId` or `policyId` from the input JSON and sets it as the `AssetId__c` field on the transaction.
2. Takes the `transactionType` from the input JSON and sets it as the `Type__c` field on the transaction.
3. Takes the `effectiveDate` from the input JSON and sets it as the `PostDate__c` and `TransactionDate__c` fields on the transaction.
4. (Optional) Takes the amount from the input JSON and sets it as the `Amount__c` field on the transaction.
5. (FSC only) Takes a `postDataDRBundleName` or a `postDataCustomClassName` Omnistudio Data Mapper as an input.
6. (Optional) Takes the `transactionName` from the input JSON and sets it as the Name field on the transaction.
7. (Optional) Takes the `additionalFields` map from the input JSON and sets any transaction fields that are specified in the map.
8. (Non-FSC) Creates a new `AssetTransaction_c` record and returns the record Id in the `transactionId` field.
    
    Or
    
    (FSC) Creates a new `InsurancePolicyTransaction` or `InsurancePolicyTransaction_c` record and returns the record Id in the `transactionId` field.
9. (FSC only) Outputs data in the `postDataDRBundleName` you specify.
10. If `calculateCommission` is `true`, the service calls `InsurancePolicyService.calculateAndSaveCommission`, which prepares the input for the `InsCommissionService.calculate` and `InsCommissionService.saveCommissions` services. After the calculate service processes the input, the save service stores the calculated value in `TotalCommissionAmount`.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122508e221">
              <p style="margin-bottom:0;">Remote Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122508e227">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d122508e221 ">
              <p style="margin-bottom:0;">
                <code>calculateCommission</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122508e227 ">
              <p><code>true</code> or <code>false</code>
              </p>
              <p>When set to <code>true</code>, the service calculates commissions for the root items and saves the total amount to <code>TotalCommissionAmount</code>.</p>
              <p id="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303243786413502"><a name="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303243786413502"><!-- --></a>When set to <code>false</code> (the default), the service doesn't calculate commissions.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="insurance_inspolicyservice__createtransaction__note_22d7ab2a9cac43284be6215658affa9a"><a name="insurance_inspolicyservice__createtransaction__note_22d7ab2a9cac43284be6215658affa9a"><!-- --></a><span class="slds-text-title_caps">Note</span>
                    <p>If you set this option to true, you also need to input at least one
                      of the producer or production code values: <code>producerId</code> ,
                      <code>productionCodeId</code>, or
                      <code>productionCodeName</code>.
                    </p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d122508e221 ">
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303247769720536"><a name="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303247769720536"><!-- --></a>
                <code>commissionType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122508e227 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303247769786552"><a name="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303247769786552"><!-- --></a>Type of commission (for example, Bonus or Standard).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d122508e221 ">
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303247769748158"><a name="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303247769748158"><!-- --></a>
                <code>commissionStatus</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122508e227 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303247769845020"><a name="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303247769845020"><!-- --></a>Status of the commission (for example, Pending, Paid, or Waived).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d122508e221 ">
              <p style="margin-bottom:0;">
                <code>producerId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122508e227 ">
              <p>Optional.</p>
              <p id="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303243784019502"><a name="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303243784019502"><!-- --></a>The processing producer ID, that is, the producer used to retrieve the commissionScheduleId and calculate the commission amount.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303247769998270"><a name="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303247769998270"><!-- --></a>Assigned to <code>InsurancePolicy.ProducerId</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d122508e221 ">
              <p style="margin-bottom:0;">
                <code>productionCodeId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122508e227 ">
              <p>Optional.</p>
              <p id="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303243784096018"><a name="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303243784096018"><!-- --></a>The production code ID.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303247770046494"><a name="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303247770046494"><!-- --></a>Assigned to <code>InsurancePolicy.ProductionCodeId__c</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Remote Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d122508e221 ">
              <p style="margin-bottom:0;">
                <code>productionCodeName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122508e227 ">
              <p>Optional.</p>
              <p id="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303243784226110"><a name="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303243784226110"><!-- --></a>The production code name passed to the InsCommissionService.calculate service.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303243784258434"><a name="insurance_inspolicyservice__createtransaction__uuid-b83b2c2b-88a6-6f19-5e96-3901c98e9e2f_para-idm3303243784258434"><!-- --></a>If&nbsp;you do not input <code>productionCodeId</code>, the service uses <code>productionCodeName</code> to look up the&nbsp;<code>productionCodeId</code>. If you input both values but they don't match,&nbsp;<code>productionCodeId</code>&nbsp;takes precedence.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service looks for the following key/value pairs:

- `assetId` or `policyId`
    
    Id of policy on which the transaction will be created
- `transactionType`
    
    Type of transaction
- `effectiveDate`
    
    Post date and transaction date of transaction
- `amount`
    
    (Optional) Transaction amount
- `transactionName`
    
    (Optional) Name of transaction. If not provided, the name is defaulted to the transaction type.
- `additionalFields`
    
    (Optional) Map of additional transaction fields to be set

For example:

`{ 	"assetId": "02i5A000005iF1MQAU", 	"transactionType": "Premium Paid", 	"effectiveDate": "2018-10-04", 	"amount": "100", 	"transactionName": "My Transaction", 	"additionalFields": { 		"StatementId__c": "a4f5A000001QFE0QAO" 	} }`

## Output JSON

The service returns the following keys and their values:

- `transactionId`
    
    Id of transaction record created

For example:

`{     "transactionId": "a3g5A000000YRPpQAO" }`

## Additional Information

Use the `additionalFields` map to set any extra fields on the transaction that are not specified in the input parameters. For example, to set the `StatementId__c` field, the `additionalFields` map looks like this:

`{     “additionalFields”: {     “StatementId__c” : “02i1I000001jaEhQAI”     } }`