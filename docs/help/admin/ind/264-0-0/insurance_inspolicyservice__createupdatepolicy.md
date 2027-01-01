---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c3becc09a0669ce3663245b455503461076fe0551be19471508bdee4b993873
title: InsPolicyService:createUpdatePolicy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__createupdatepolicy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createupdatepolicy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef49b7ffe9ffc8b3835ba966dcda738c4d71c00126e2262c3526d8f800d3c816
description: Use this service to create a new insurance policy or to update an existing policy with new information.
products:
  - Insurance
release: "264"
---
# InsPolicyService:createUpdatePolicy

Use this service to create a new insurance policy or to update an existing policy with new information.

This service can be used with Salesforce Financial Services Cloud for optional Payment Schedule creation support.

Class: `InsPolicyService`

Method: `createUpdatePolicy`

## How it works

1. The service searches the input JSON for the `inputKey`. The `inputKey` node contains the information the service needs to create or update a policy. The information this service requires includes:
    
    - `accountId`
    - `term`
    - `productConfigurationDetail` records
    - `insuredItems` records (optional)
    - `endDate`
    - `effectiveDate`
2. Creates a Policy (asset) object.
3. If there's an existing payment schedule for the policy, the service returns an error message.
4. If there's an initial payment, an **InsurancePolicyTransaction** will be created. In addition to the creation of the transaction, transaction breakdown data populates into the transaction detail object. This object stores data about how much each asset, participant, or coverage contributes to total transaction amounts in terms of premium, tax, and fees. Only assets, participants, and coverages with at least one value greater than zero for premium, tax, or fees are displayed. You must add the transaction detail object to the Related List for Transaction.
5. If saving the payment schedule, the records will be linked to the Policy's **Original Policy Id**.
6. If `taxesAndfees`, `taxAmount`, and/or `feeAmount` nodes are present in the input JSON, the tax and/or fee records are created.
7. Returns a policy ID in the output JSON if the service is not passed an `assetId`.
    
    If the service is passed an `assetId` in the input JSON, it updates the asset specified by the `assetId`.
8. If `calculateCommission=true`: the service calls `InsurancePolicyService.calculateAndSaveCommission`, which prepares the input for the `InsCommissionService.calculate` and `InsCommissionService.saveCommissions` services. After the calculate service processes the input, the save service stores the calculated value in `TotalCommissionAmount`.
    
    - The service calls `InsurancePolicyService.calculateAndSaveCommission`, which prepares the input for the `InsCommissionService.calculate` and `InsCommissionService.saveCommissions` services.
    - The commission type (for example, Commission or Bonus) is passed to the `InsCommissionService.saveCommissions` service as `commissionType`.
    - The commission status (for example, Waived or Paid) is passed to the `InsCommissionService.saveCommissions` service as `commissionStatus`.
    
    After the calculate service processes the input, the save service stores the calculated value in `TotalCommissionAmount`.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note The `endDate` and `effectiveDate` determine the policy duration. The duration of the first policy version can be less than 365 days, or less than 366 days in a leap year. See [Considerations and Limitations for Insurance Policies](https://help.salesforce.com/s/articleview?id=ind.insurance_considerations_and_limitations_for_insurance_policies.htm&type=5).

Taxes and Fees

Here's how this service works if taxes and fees are used:

- If the `taxesAndFees` field is specified on a JSON record, a corresponding `AssetPricingAdjustment__c` record persists for each item in the `taxesAndFees` list.
- If the `taxAmount` field is specified on a JSON record, the `TaxAmount__c` field is set to the value of the taxAmount field on the created `AssetItem`.
- If the `feeAmount` field is specified on a JSON record, the `FeeAmount__c` field is set to the value of the `feeAmount` field on the `AssetItem`.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94907e336">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94907e342">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>assetId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The Id of an existing policy that this service updates based on new or updated information. Used when the service needs to update an existing policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>createContactForParticipants</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional.</p>
              <p><code>true</code> or <code>false</code> </p>
              <p>Defaults to <code>true</code>.</p>
              <p style="margin-bottom:0;">If <code>false</code>, the service doesn't create contact records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>createInsuredItemsRelationships</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p><code>true</code> or <code>false</code> </p>
              <p>If this option is set to true, you can specify a list of <code>instanceKey</code> &gt; <code>parentInstanceKey</code> relationships between insured items.</p>
              <p style="margin-bottom:0;">This option supports parent &gt; child and parent &gt; child &gt; grandchild insured item relationships.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>createTransaction</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional.</p>
              <p><code>true</code> or <code>false</code> </p>
              <p>Defaults to <code>false</code>.</p>
              <p>If <code>true</code>, the service creates a transaction that is used by the revenue schedule services.</p>
              <p style="margin-bottom:0;">The service also populates transaction breakdown data into the transaction detail object. It displays data about how much each asset, participant, and coverage contributes to the total transaction amount in terms of premium, tax, and fees. Only those assets, participants, and coverages are displayed which have at least one non-zero value for premium, tax, and fee amounts. The transaction detail object must be added to the related list of transactions. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <code>coolingOffPeriod</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional</p>
              <p>The number of days you can delay the first payment schedule entry. ​ ​</p>
              <p>With cooling off period, the first payment schedule date of the policy is calculated as the effective date + the number of days. </p>
              <p>For example, there is a monthly payment frequency where the effective date is Jan 5, and the first payment schedule date is Jan 5. If we apply a cooling off period of 14 days, the first payment schedule entry changes from Jan 5 to Jan 19. The remaining monthly payment schedule dates remain unchanged. </p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Cooling off period must be in range of 1 to 28 days from the start date of the policy.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>%“YYYY-MM-DD HH:MM:SS” or %OmniScriptDataElement%</p>
              <p>The date that the policy (or policy update) goes into effect.</p>
              <p>If there's no <code>effectiveDate</code> value in the option map, the service looks for it in the <code>rootAttributes</code> map. If the service can't find an <code>effectiveDate</code> there, it uses today's date.</p>
              <p style="margin-bottom:0;">If you're using the Insurance Industries Extension package, the timestamp value in the <code>effectiveDate</code> option is ignored. Instead, the effective date timestamp value is set to 12:00 a.m. of the selected effective date, and the expiration date value is set to 11:59 p.m. for the selected expiration date. The timestamp is set by using the user's specified timezone.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>generatePolicyNumber</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p><strong class="uicontrol">true</strong> or <strong class="uicontrol">false</strong> </p>
              <p style="margin-bottom:0;">If <code>true</code>, this option uses the <code>UniqueIdGenerator</code> to create a unique policy number. This number is stored as <code>Asset.SerialNumber</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>includePaymentSchedule</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional.</p>
              <p><code>True</code> if the payment schedule will be created for the policy.</p>
              <p style="margin-bottom:0;">Default is <code>false</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>includeRevenueSchedule</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional.</p>
              <p><code>true</code> or <code>false</code> </p>
              <p>If <code>true</code>, this option calls the InsPolicyRevenueScheduleService: createRevenueSchedule service to create a revenue schedule or InsPolicyRevenueScheduleService: modifyRevenueSchedule if the policy is being updated.</p>
              <p style="margin-bottom:0;">If <code>false</code>, the service doesn't create a revenue schedule for this policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>initialPaymentRule</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Either <strong class="uicontrol">Percentage</strong>, <strong class="uicontrol">Months</strong>, or <strong class="uicontrol">Days</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>initialTransactionName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional.</p>
              <p>The transaction name.</p>
              <p style="margin-bottom:0;">The default is to use the same value as&nbsp;<code>initialPaymentTransactionType</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>initialPaymentTransactionType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional.</p>
              <p>The transaction type.</p>
              <p style="margin-bottom:0;">Default value is <strong class="uicontrol">Premium Charge</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>initialPaymentValue</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Required if the <code>initialPaymentRule</code> is provided.</p>
              <p style="margin-bottom:0;">The <strong class="uicontrol">Percentage</strong> value, or the number of <strong class="uicontrol">Months</strong> or <strong class="uicontrol">Days</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>inputKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">A JSON that this service pulls necessary information from in order to create or update a policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>isCreatingPolicyTerms</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p><code>true</code> or <code>false</code> </p>
              <p style="margin-bottom:0;">When set to <code>true</code>, the service returns a <code>policyTermIds</code> node in the output JSON.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>isFsc</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional.</p>
              <p><code>True</code> if the Policy to be created is an InsurancePolicy object.</p>
              <p>Default is <code>false</code>.</p>
              <p>You can specify either<code>postDataCustomClassName</code> or <code>postDataDRBundleName</code>.</p>
              <p style="margin-bottom:0;">If you do not specify one of these options, the service defaults to <code>postDataCustomClassName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>paymentCalculationMethod</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Required if <code>includePaymentSchedule</code> is <code>true</code>.</p>
              <p style="margin-bottom:0;">Overrides the Policy's <strong class="uicontrol">Premium Calculation Method</strong> value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>paymentFrequency</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Required if <code>includePaymentSchedule</code> is <code>true</code>.</p>
              <p style="margin-bottom:0;">Overrides the Policy's <strong class="uicontrol">PremiumFrequency</strong> value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>paymentStartDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional.</p>
              <p>The date of the first payment schedule entry.</p>
              <p style="margin-bottom:0;">Default is the Policy's effective date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>paymentType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Required if <code>includePaymentSchedule</code> is <code>true</code>.</p>
              <p style="margin-bottom:0;">Overrides the Policy's <strong class="uicontrol">Premium Payment Type</strong> value.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>postDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional.</p>
              <p>You must specify either this option or <code>postDataDRBundleName</code>.</p>
              <p style="margin-bottom:0;">Default value is set to&nbsp;<strong class="uicontrol">PostInsurancePolicy</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>postDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional.</p>
              <p>You must specify either this option or <code>postDataCustomClassName</code>.</p>
              <p style="margin-bottom:0;">If you do not specify this option, the default is <code>postDataCustomClassName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>transactionType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>%OmniScriptDataElement%</p>
              <p>Use if <code>includeRevenueSchedule</code> is set to true.</p>
              <p style="margin-bottom:0;">If no value is set, defaults to Sold Policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794149344"><a name="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794149344"><!-- --></a>
                <code>calculateCommission</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p id="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794386156"><a name="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794386156"><!-- --></a><code>true</code> or <code>false</code> </p>
              <p id="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794438214"><a name="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794438214"><!-- --></a>When set to <code>true</code>, the service calculates commissions for the root items and saves the total amount to <code>TotalCommissionAmount</code>.</p>
              <p id="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794465704"><a name="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794465704"><!-- --></a>When set to <code>false</code> (the default), the service doesn't calculate commissions.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_note-idm3303243794493042"><a name="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_note-idm3303243794493042"><!-- --></a><span class="slds-text-title_caps">Note</span>
                    <p>If you set this option to true, the service requires at least one of the producer or production code values: <code>producerId</code> , <code>productionCodeId</code>, or <code>productionCodeName</code>.</p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>commissionType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Type of commission (for example, Bonus or Standard).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>commissionStatus</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional</p>
              <p style="margin-bottom:0;">Status of the commission (for example, Pending, Paid, or Waived).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code id="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_code-idm3303243794218614"><a name="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_code-idm3303243794218614"><!-- --></a>producerId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional</p>
              <p id="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794566652"><a name="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794566652"><!-- --></a>The processing producer ID, that is, the producer used to retrieve the commissionScheduleId and calculate the commission amount.</p>
              <p style="margin-bottom:0;">Assigned to assigned to <code>InsurancePolicy.ProducerId</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794261288"><a name="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794261288"><!-- --></a>
                <code>productionCodeId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional</p>
              <p id="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794610350"><a name="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794610350"><!-- --></a>The production code ID.</p>
              <p style="margin-bottom:0;">Assigned to <code>InsurancePolicy.ProductionCodeId__c</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code id="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_code-idm3303243794318282"><a name="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_code-idm3303243794318282"><!-- --></a>productionCodeName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional</p>
              <p id="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794651136"><a name="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794651136"><!-- --></a>The production code name passed to the InsCommissionService.calculate service.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794675754"><a name="insurance_inspolicyservice__createupdatepolicy__uuid-8883c672-10b9-7101-9576-7059fbe1622f_para-idm3303243794675754"><!-- --></a>If&nbsp;you do not input <code>productionCodeId</code>, the service uses <code>productionCodeName</code> to look up the&nbsp;<code>productionCodeId</code>. If you input both values but they don't match,&nbsp;<code>productionCodeId</code>&nbsp;takes precedence.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>memberPlanIntegrationProcedure</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p style="margin-bottom:0;">Initiates a custom integration procedure based on the user configuration. When you use this option, it passes all options of the service to the custom integration procedure and all policy Ids as input to integrate with the object, for example the insurance policy object with the member plan.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>ratingDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>The rating date that was used to price the input JSON. </p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You can't pass a specific time for ratingField as the field type is Date. So, the rating date timestamp defaults to 12:00 am. </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <p style="margin-bottom:0;">
                <code>term</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>The term of the policy the service will create.</p>
              <p style="margin-bottom:0;">InsPolicyService:createUpdatePolicy supports only annual policy terms.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e336 ">
              <code>useIsPaidFlag</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e342 ">
              <p>Optional</p>
              <p>If true with <code>includePaymentSchedule</code> also set true, the service creates contribution records of policy components for each payment schedule entry.</p>
              <p style="margin-bottom:0;">The default value is false.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service looks for the value of the `inputKey`.

For this example, `inputKey` = `newPolicyJSON`.

```
"newPolicyJSON": {
  "accountId": "001f400000OSHq2AAH",
  "term": "Annual",
  "endDate": "2019-05-14T07:00:00.000Z",
  "effectiveDate": "2018-05-15T07:00:00.000Z",
  "productConfigurationDetail": {
    ...
  },
  "insuredItems": {
    ...
  },
  "additionalFields": {
    "SerialNumber": "AUTO-123",
    "Status": "InForce",
    "vlocityins2__Type__c": "AUTO",
    "vlocityins2__PaymentMethodId__c": "a2Rf40000002NrgEAE"
  },
}
```

The JSON inside the `inputKey` includes several key/value pairs the service needs to create or update a policy. It also includes the product JSON, with pricing for the insured items and the total policy.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94907e1381">
              <p style="margin-bottom:0;">Key</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d94907e1387">
              <p style="margin-bottom:0;">Value</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1381 ">
              <p style="margin-bottom:0;">
                <code>accountId</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1387 ">
              <p style="margin-bottom:0;">The generated account Id for the asset.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1381 ">
              <p style="margin-bottom:0;">
                <code>additionalFields</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1387 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Key/value pairs including any policy (asset) fields that are not part of the service.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1381 ">
              <p style="margin-bottom:0;">
                <code>endDate</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1387 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">The date that the policy expires.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1381 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1387 ">
              <p>The date that the policy goes into effect.</p>
              <p style="margin-bottom:0;">If there's no <code>effectiveDate</code> value in the option map, the service looks for it in the <code>rootAttributes</code> map. If the service can't find an <code>effectiveDate</code> there, it uses today's date.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1381 ">
              <p style="margin-bottom:0;">
                <code>insuredItems</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1387 ">
              <p style="margin-bottom:0;">The key/value pairs of the insured items the service uses to create the policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1381 ">
              <p style="margin-bottom:0;">
                <code>modificationDate</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1387 ">
              <p style="margin-bottom:0;">The date the policy was modified</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1381 ">
              <p style="margin-bottom:0;">
                <code>productConfigurationDetail</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1387 ">
              <p style="margin-bottom:0;">An array of records that follow the product JSON structure model. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1381 ">
              <p style="margin-bottom:0;">
                <code>term</code>
              </p>
            </td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d94907e1387 ">
              <p style="margin-bottom:0;">The term of the policy the service will create.</p>
            </td>

          </tr>
        </tbody>
      </table>

The `insuredItems` records for this example includes the insured items and the values the user selected for each one.

For this example, `inputKey` = `quotepolicyJSON`.

```
"quotepolicyJson": {
  "productConfigurationDetail": {
    ...
  }
  "insuredItems": {
    "DRIVER": [{
        "GENDER": "Female",
        "FN": "Joan",
        "AGE": 20,
        "LN": "Smith",
        "instanceKey": "Joan Smith",
        "isPrimary": false
        "isParent": false
      },
      {
        "GENDER": "Male",
        "FN": "John",
        "AGE": 30,
        "LN": "Smith",
        "instanceKey": "John Smith",
        "isPrimary": false
        "isParent": false
      },
      {
        "GENDER": "Male",
        "FN": "Robert",
        "AGE": 30,
        "LN": "Henderson",
        "instanceKey": "Robert Henderson",
        "isPrimary": false
        "isParent": false
      },
      {
        "GENDER": "Female",
        "FN": "Kinsey",
        "AGE": 20,
        "LN": "Schell",
        "instanceKey": "Kinsey Schell",
        "isPrimary": false
        "isParent": false
      }
    ],
    "AUTO": [{
        "autoLicNum": "Lexus",
        "autoModel": "LX250",
        "autoYear": 2015,
        "instanceKey": "2015 Lexus LX250",
        "BodyClass": "Sedan/Saloon",
        "VehicleType": "PASSENGER CAR",
        "isPrimary": true
        "isParent": true
      },
      {
        "autoLicNum": "Honda",
        "autoModel": "Odyssey",
        "autoYear": 2006,
        "instanceKey": "2006 Honda Odyssey",
        "BodyClass": "Minivan",
        "VehicleType": "MULTIPURPOSE PASSENGER VEHICLE (MPV)",
        "isPrimary": true
        "isParent": true                                
      }
    ]
  },
  "accountId": "0011I00000QknfjQAB",
  "opportunityId": "0061I00000AV8gBQAT"
},
"quoteId": "0Q01I000000206USAQ",
"error": "OK"
```

## Output JSON

The service returns the policy ID of the newly created policy.

```
{
    "policyId": "02if4000001uCZXAA2",
    "error": "OK"
}
```

If the `isCreatingPolicyTerms` remote option is set to `true`, a `policyTermIds` node is included. Here's an example of a `policyTermIds` node:

`{      "policyId": "02i6g000000h110AAA",    "policyTermIds": [     "a5X6g000001LeUUEA0",     "a5X6g000001LeUVEA0",     "a5X6g000001LeUWEA0",     "a5X6g000001LeUXEA0",     "a5X6g000001LeUYEA0",     "a5X6g000001LeUZEA0",     "a5X6g000001LeUaEAK",     "a5X6g000001LeUbEAK",     "a5X6g000001LeUcEAK",     "a5X6g000001LeUdEAK",     "a5X6g000001LeUeEAK",     "a5X6g000001LeUfEAK"   ] }`

## Examples

The service is typically used in the OmniScript Quote-to-Policy pattern.