---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1853c93ca84e9233a13c126fcf802ffaa4e9982d77b6c66b134677fd9672aa1
title: InsPolicyService:createPolicyVersion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyservice__createpolicyversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpolicyversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b678b3d509282f87e474bc0ea58a81f56934424d24e89b18f5302ba677527d54
description: Use this service to create a new version of an existing policy, while maintaining the existing policy record as-is.
products:
  - Insurance
release: "264"
---
# InsPolicyService:createPolicyVersion

Use this service to create a new version of an existing policy, while maintaining the existing policy record as-is.

This service enables policy versioning. All changes to a policy are tracked in different versions of that policy. You can use it in modify policy and cancel policy OmniScripts and Integration Procedures. You can also use this service to reinstate expired and canceled policies.

This service works with the Salesforce Financial Services Cloud for optional Payment Schedule creation support.

Class: `InsPolicyService`

Method: `createPolicyVersion`

## How It Works

1. Takes the `assetId` or `policyId` of the current policy, and the JSON indicated by the `inputKey`.
2. Creates a clone of the original policy.
3. If there's an existing payment schedule, the service updates the payment schedule and creates a payment schedule entry on effective date of endorsement. If `useIsPaidFlag` is true, all the future payment schedule entries (from effective date) without transactions (for which the status field is `Valid` and `isPaid` field is unchecked) are updated based on newer values of premium, tax, and fee. The new payment schedule entry contains the adjusted values of premium, tax, and fee based on new premiums, taxes, and fees and updated payment schedule entries. Also, the contribution records of policy components in each payment schedule entry are updated.
4. The service uses the previous Policy's Premium Calculation Method, Payment Type, and Premium Frequency, and the new Policy's Total Premium For Term, Total Fee For Term, and Total Tax For Term to generate the modified payment schedule. In addition to the creation of the transaction, transaction breakdown data populates into the transaction detail object. This object stores data about how much each asset, participant, or coverage contributes to total transaction amounts in terms of premium, tax, and fees. Only assets, participants, and coverages with at least one value greater than zero for premium, tax, or fees are displayed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Premium Calculation Method, Payment Type, and Premium Frequency aren't copied over from previous policy and must be passed as inputs to the service through the JSON.
5. If `includeRevenueSchedule` is set to true, it calls revenue schedule service to modify the revenue schedule.
6. If it is the first modification of this policy, the service stamps the `originalVersionId__c` and `previousVersionId__c` with the same `assetId`. If this is not the first modification of this policy, the service carries over the `OriginalVersionId__c` to the new version and stamps the previous `assetId` to `PreviousVersionId__c` in the new policy.
7. If the `taxesAndFees`, `taxAmount`, and/or `feeAmount` nodes are included in the input JSON, the corresponding tax/fee fields and/or records are created and prorated on the new version of the policy.
8. If applicable, an InsurancePolicyTransaction will be created for the payment adjustment.
9. If `calculateCommission` is `true`, the service calls `InsurancePolicyService.calculateAndSaveCommission`, which prepares the input for the `InsCommissionService.calculate` and `InsCommissionService.saveCommissions` services. After the calculate service processes the input, the save service stores the calculated value in `TotalCommissionAmount`, and then rolls up the value and adds it to the `TotalCommissionAmount` of the original Policy.
10. If the `disableAttributeCategories` flag in the `getquotedetail` service is set to true, the service omits the attributeCategory node from the response and the `createPolicyVersion` service fails to create policy terms. To make sure that the `createPolicyVersion` service creates policy terms, set the the `disableAttributeCategories` flag in the in the `getQuoteDetail` service to false.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note The service additionally supports endorsements of policies where the duration of the original policy version is less than 365 days, or less than 366 days in a leap year. See [Considerations and Limitations for Insurance Policies](https://help.salesforce.com/s/articleview?id=ind.insurance_considerations_and_limitations_for_insurance_policies.htm&type=5).

## Taxes and Fees

Here's how this service works for taxes and fees:

- If the `taxesAndFees` field is specified on a JSON record, a corresponding `AssetPricingAdjustment__c` record persists for each item in the `taxesAndFees` list.
- If the `taxAmount` field is specified on a JSON record, the `TaxAmount__c` field will be set to the value of the `taxAmount` field on the created `AssetItem` object.
- If the `feeAmount` field is specified on a JSON record, the `FeeAmount__c` field will be set to the value of the `feeAmount` field on the created `AssetItem`.

As far as the current (newly created policy) is concerned:

- If the current policy has a `TotalTaxAmount__c`, that value is prorated over the effective and end dates and set on the `TotalTaxForTerm__c` field.
- If the current policy has a `TotalFeeAmount__c`, that value is prorated over the effective and end dates and set on the `TotalFeeForTerm__c` field.
- If the `AssetItem` on the current policy has a `TaxAmount__c` that value is prorated over the effective and end dates and set on the `ProratedTaxAmount__c` field.
- If the `AssetItem` on the current policy has a `FeeAmount__c` that value is prorated over the effective and end dates and set on the `ProratedFeeAmount__c` field.

For policies already created, here's how the taxes and fees are passed around:

- If the previous policy has a `TotalTaxAmount__c`, that value is prorated over the new effective and end dates, and is set on the `TotalTaxForTerm__c` field.
- If the previous policy has a `TotalFeeAmount__c`, that value is prorated over the new effective and end dates, and is set on the `TotalFeeForTerm__c` field.
- If the AssetItem fields have a `TaxAmount__c`, then that value is prorated over the new effective and end dates, and is set on the `ProratedTaxAmount__c` field.
- If the  `AssetItem` fields on the previous policy have a `FeeAmount__c`, that value is prorated over the new effective and end dates, and is set on the `ProratedFeeAmount__c` field.

Finally, if the `createTransaction` option (see below) is set to true, and the new policy version has associated taxes and fees, the `TaxAmount__c` and `FeeAmount__c` fields on the created transaction are set to the difference between the new (current) policy and the previous policy’s `TotalTaxForTerm__c` and `TotalFeeForTerm__c`.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57019e438">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57019e444">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;"><code>assetId </code> or <code>policyId</code> </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the current policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm1883317875068204"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm1883317875068204"><!-- --></a>
                <code>createContactForParticipants</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional.</p>
              <p id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm1883317875117686"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm1883317875117686"><!-- --></a><code>true</code> or <code>false</code> </p>
              <p id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm1883317875145284"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm1883317875145284"><!-- --></a>Defaults to <code>true</code>.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm1883317875180850"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm1883317875180850"><!-- --></a>If <code>false</code>, the service doesn't create contact records.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>createInsuredItemsRelationships</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p><code>true</code> or <code>false</code> </p>
              <p>If this option is set to true, you can specify a list of <code>instanceKey</code> &gt; <code>parentInstanceKey</code> relationships between insured items.</p>
              <p style="margin-bottom:0;">This option supports parent &gt; child and parent &gt; child &gt; grandchild insured item relationships.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>createTransaction</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional.</p>
              <p><code>true </code>or <code>false</code></p>
              <p>Defaults to <code>false</code>.</p>
              <p style="margin-bottom:0;">If <code>true</code>, the service creates a transaction that will be used by the revenue schedule services.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p><code>“YYYY-MM-DD HH:MM:SS”</code> or <code>%OmniScriptDataElement%</code> </p>
              <p>The date that the policy goes into effect.</p>
              <p>If there's no <code>effectiveDate</code> value in the option map, the service looks for it in the <code>rootAttributes</code> map. If the service can't find an <code>effectiveDate</code> there, it uses today's date.</p>
              <p style="margin-bottom:0;">If you're using the Insurance Industries Extension package, the timestamp value in the <code>effectiveDate</code> option is ignored. Instead, the effective date timestamp value is set to 12:00 a.m. of the selected effective date, and the expiration date value is set to 11:59 p.m. for the selected expiration date. The timestamp is set by using the user's specified timezone.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>getDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional.</p>
              <p>The name of the custom class this service uses to retrieve policy (asset) information.</p>
              <p id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303266230304002"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303266230304002"><!-- --></a>If you're using Salesforce FSC, you must specify either this option or <code>postDataDRBundleName</code>.</p>
              <p style="margin-bottom:0;">Default value is set to&nbsp;<strong class="uicontrol">GetInsurancePolicy</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional,</p>
              <p id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm73151831299934"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm73151831299934"><!-- --></a>The name of the Data Mapper this service uses to retrieve policy (asset) information.</p>
              <p id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm73151832970946"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm73151832970946"><!-- --></a>If you're using Salesforce FSC, you must specify either this option or <code>getDataCustomClassName</code>.</p>
              <ul>
                <li>
                  <p>If you specify both, the service uses the <code>getDataDRBundleName</code> value.</p>
                </li>

                <li>
                  <p>If you don't specify either, the service uses the default value for <code>getDataCustomClassName</code> (<strong class="uicontrol">GetInsurancePolicy</strong>).</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>includePaymentSchedule</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional.</p>
              <p><code>True</code> if the payment schedule will be updated for the policy.</p>
              <p style="margin-bottom:0;">Default is <code>false</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>includeRevenueSchedule</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional. Used only if <code>createTransaction</code> is set to <code>true</code>.</p>
              <p><code>true</code> or <code>false</code> </p>
              <p style="margin-bottom:0;">If <code>true</code>, this option calls InsPolicyRevenueScheduleService: modify </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>inputKey</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">
                <code>%theJSONyouneed%</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>isCreatingPolicyTerms</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p><code>true</code> or <code>false</code> </p>
              <p style="margin-bottom:0;">When set to <code>true</code>, the service returns a <code>policyTermIds</code> node in the output JSON.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>postDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional.</p>
              <p>The name of the custom class this service uses to save the new policy version.</p>
              <p>If you're using Salesforce FSC, you must specify either this option or <code>postDataDRBundleName</code>.</p>
              <p style="margin-bottom:0;">Default value is set to&nbsp;<strong class="uicontrol">PostInsurancePolicy</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>postDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional.</p>
              <p>The name of the Data Mapper this service uses to save the new policy version.</p>
              <p>If you're using SalesForce FSC, you must specify either this option or <code>postDataCustomClassName</code>.</p>
              <ul>
                <li>
                  <p>If you specify both, the service uses the <code>postDataDRBundleName</code> value.</p>
                </li>

                <li>
                  <p>If you don't specify either, the service uses the default value for <code>postDataCustomClassName</code> (<strong class="uicontrol">PostInsurancePolicy</strong>).</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>transactionType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional. Used only if <code>createTransaction</code> is set to <code>true</code>.</p>
              <p style="margin-bottom:0;">If no value is provided for <code>transactionType</code>, it defaults to <code>Changed/Endorsed</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>updateDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional.</p>
              <p>Updates the current policy.</p>
              <p>If you're using Salesforce FSC, you must specify either this option or <code>updateDataDRBundleName</code>.</p>
              <p style="margin-bottom:0;">Default value is set to&nbsp;<strong class="uicontrol">PostInsurancePolicy</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>updateDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional.</p>
              <p>The name of the Data Mapper this service uses to update the current policy.</p>
              <p>If you're using Salesforce FSC, you must specify either this option or <code>updateDataCustomClassName</code>.</p><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_itemizedlist-idm3303266236020606"><!-- --></a>
              <ul id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_itemizedlist-idm3303266236020606">
                <li>
                  <p>If you specify both, the service uses the <code>updateDataDRBundleName</code> value.</p>
                </li>

                <li>
                  <p>If you don't specify either, the service uses the default value for <code>updateDataCustomClassName</code> (<strong class="uicontrol">PostInsurancePolicy</strong>).</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>useLocalTimezone</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p><code>true</code> or <code>false</code> </p>
              <p>Defaults to <code>true</code>.</p>
              <p>When set to <code>true</code>, this service uses the local timezone in which the policy version is created.</p>
              <p style="margin-bottom:0;">When set to <code>false</code>, this services uses GMT as the timezone.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>calculateCommission</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243792143790"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243792143790"><!-- --></a><code>true</code> or <code>false</code> </p>
              <p id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243792241270"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243792241270"><!-- --></a>When set to <code>true</code>, the service calculates commissions for the root items and saves the total amount to <code>TotalCommissionAmount</code>.</p>
              <p id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243792275858"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243792275858"><!-- --></a>When set to <code>false</code> (the default), the service doesn't calculate commissions.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="insurance_inspolicyservice__createpolicyversion__note_22d7ab2a9cac43284be6215658affa9a"><a name="insurance_inspolicyservice__createpolicyversion__note_22d7ab2a9cac43284be6215658affa9a"><!-- --></a><span class="slds-text-title_caps">Note</span>
                    <p>If you set this option to true, you also need to input at least one of the producer or production code values: <code>producerId</code> , <code>productionCodeId</code>, or <code>productionCodeName</code>.</p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>commissionType</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303247770687736"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303247770687736"><!-- --></a>Type of commission (for example, Bonus or Standard).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>commissionStatus</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303247770719556"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303247770719556"><!-- --></a>Status of the commission (for example, Pending, Paid, or Waived).</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243792064780"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243792064780"><!-- --></a>
                <code>producerId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional.</p>
              <p id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243790766310"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243790766310"><!-- --></a>The processing producer ID, that is, the producer used to retrieve the commissionScheduleId and calculate the commission amount.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303247770822018"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303247770822018"><!-- --></a>Assigned to <code>InsurancePolicy.ProducerId</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243790640996"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243790640996"><!-- --></a>
                <code>productionCodeId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional.</p>
              <p id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243791761410"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243791761410"><!-- --></a>The production code ID.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303247770843280"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303247770843280"><!-- --></a>Assigned to <code>InsurancePolicy.ProductionCodeId__c</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243790676558"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243790676558"><!-- --></a>
                <code>productionCodeName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional.</p>
              <p id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243791795088"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243791795088"><!-- --></a>The production code name passed to the InsCommissionService.calculate service.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243791815648"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3303243791815648"><!-- --></a>If&nbsp;you do not input <code>productionCodeId</code>, the service uses <code>productionCodeName</code> to look up the&nbsp;<code>productionCodeId</code>. If you input both values but they don't match,&nbsp;<code>productionCodeId</code>&nbsp;takes precedence.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3283267259035786"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3283267259035786"><!-- --></a>
                <code>memberPlanIntegrationProcedure</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p style="margin-bottom:0;" id="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3283267259071652"><a name="insurance_inspolicyservice__createpolicyversion__uuid-80c64af8-ac35-fc2a-0516-444dc6eea031_para-idm3283267259071652"><!-- --></a>Initiates a custom integration procedure based on the user configuration. When you use this option, it passes all options of the service to the custom integration procedure and all policy Ids as input to integrate with the object, for example the insurance policy object with the member plan.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>ratingDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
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
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <code>term</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>The term of the policy that the service creates. </p>
              <p style="margin-bottom:0;">InsPolicyService:createPolicyVersion supports only annual policy terms.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e438 ">
              <p style="margin-bottom:0;">
                <code>useIsPaidFlag</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d57019e444 ">
              <p>Optional</p>
              <p>Specifies if <code>IsPaid</code> flag must be enabled or not. </p>
              <p>If true, <code>isPaid</code> field on payment schedule entry object is considered during premium, tax, and fee calculation.</p>
              <p style="margin-bottom:0;">The default value is false. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service looks for the `inputKey` specified within the product JSON.

```
"policyJson": {
  "productConfigurationDetail": {
    "insuredItems": {
      "Auto": [{
          "instanceKey": "2015 Lexus LX250",
          "autoLicNum": "Lexus",
          "autoModel": "LX150",
          "autoYear": 2015,
          "BodyClass": "Sedan/Saloon",
          "VehicleType": "PASSENGER CAR",
          "isPrimary": true
                                        "isParent": true
        },
        {
          "instanceKey": "2006 Honda Odyssey",
          "autoLicNum": "Honda",
          "autoModel": "Odyssey",
          "autoYear": 2006,
          "BodyClass": "Minivan",
          "VehicleType": "MULTIPURPOSE PASSENGER VEHICLE (MPV)",
          "isPrimary": true
                                        "isParent": true
        },
        {
          "instanceKey": "2018 530 BMW",
          "autoLicNum": "530",
          "autoModel": "BMW",
          "autoYear": 2018,
          "BodyClass": "Sedan/Saloon",
          "VehicleType": "PASSENGER CAR",
          "isPrimary": true
                                        "isParent": true
        },
        {
          "instanceKey": "2016 Camry Toyota",
          "autoLicNum": "Camry",
          "autoModel": "Toyota",
          "autoYear": 2016,
          "BodyClass": "Sedan/Saloon",
          "VehicleType": "PASSENGER CAR",
          "isPrimary": true
                                        "isParent": true
        }
      ],
      "Driver": [{
          "AGE": 20,
          "instanceKey": "Joan Smith",
          "FN": "Joan",
          "GENDER": "Female",
          "LN": "Smith",
          "isPrimary": false
                                        "isParent": false
        },
        {
          "AGE": 30,
          "instanceKey": "John Smith",
          "FN": "John",
          "GENDER": "Male",
          "LN": "Smith",
          "isPrimary": false
                                        "isParent": false
        },
        {
          "AGE": 30,
          "instanceKey": "Robert Henderson",
          "FN": "Robert",
          "GENDER": "Male",
          "LN": "Henderson",
          "isPrimary": false
                                        "isParent": false    
        },
        {
          "AGE": 20,
          "instanceKey": "Kinsey Schell",
          "FN": "Kinsey",
          "GENDER": "Female",
          "LN": "Schell",
          "isPrimary": false
                                        "isParent": false
        }
      ]
    },
    "accountId": "001f400000RrQSrAAN"
  }
```

If the `isCreatingPolicyTerms` remote option is set to `true`, a `policyTermIds` node is included. Here's an example of a `policyTermIds` node:

```
{  
   "policyId": "02i6g000000h110AAA",
   "policyTermIds": [
    "a5X6g000001LeUUEA0",
    "a5X6g000001LeUVEA0",
    "a5X6g000001LeUWEA0",
    "a5X6g000001LeUXEA0",
    "a5X6g000001LeUYEA0",
    "a5X6g000001LeUZEA0",
    "a5X6g000001LeUaEAK",
    "a5X6g000001LeUbEAK",
    "a5X6g000001LeUcEAK",
    "a5X6g000001LeUdEAK",
    "a5X6g000001LeUeEAK",
    "a5X6g000001LeUfEAK"
  ]
}
```

## Output JSON

The service returns the new policy version number in the output JSON.

`{     "policyId": "02i0b00000uRwhVAAS"     "error": "ok" }`