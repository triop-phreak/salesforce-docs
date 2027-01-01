---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f9ae8bbfab836bcfc39222e139f15b20f5a2b42c8e7dc27cc019214fd77b26f
title: Asset to Insurance Policy Object Model Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_asset_to_insurance_policy_object_model_mapping_599506.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_asset_to_insurance_policy_object_model_mapping_599506.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd7971c74b13b70ef642461ea390d1757c736912c4ccf8b65dd7d18ec082b316
description: Learn how fields in the Asset object model correspond to fields in the Insurance Policy object model. Use these field mappings when you create scripts that move insurance policy data from one model to the other.
products:
  - Insurance
release: "264"
---
# Asset to Insurance Policy Object Model Mapping

Learn how fields in the Asset object model correspond to fields in the Insurance Policy object model. Use these field mappings when you create scripts that move insurance policy data from one model to the other.

A CSV file containing all the mappings is available to download:

[FSC to Vlocity Asset Model Mappings](https://volt.my.salesforce.com/sfc/p/o0000000ikm8/a/3m000000nwyb/gad.0e2opqzdfoi4q8y.gqckw1gruwxjemif54uskzu)

## Harmonized Objects

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e52">
              <p style="margin-bottom:0;">Insurance Policy Model Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e58">
              <p style="margin-bottom:0;">Asset Model Object</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Insurance Policy Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e52 ">
              <p style="margin-bottom:0;">InsurancePolicy</p>
            </td>

            <td data-label="Asset Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e58 ">
              <p style="margin-bottom:0;">Asset</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e52 ">
              <p style="margin-bottom:0;">InsurancePolicyCoverage</p>
            </td>

            <td data-label="Asset Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e58 ">
              <p style="margin-bottom:0;">AssetCoverage__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e52 ">
              <p style="margin-bottom:0;">InsurancePolicyAsset</p>
            </td>

            <td data-label="Asset Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e58 ">
              <p style="margin-bottom:0;">AssetInsuredItem__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e52 ">
              <p style="margin-bottom:0;">InsurancePolicyParticipant</p>
            </td>

            <td data-label="Asset Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e58 ">
              <p style="margin-bottom:0;">AssetPartyRelationship__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e52 ">
              <p style="margin-bottom:0;">InsurancePolicyMemberAsset</p>
            </td>

            <td data-label="Asset Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e58 ">
              <p style="margin-bottom:0;">InsuredItemPartyRelationship__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e52 ">
              <p style="margin-bottom:0;">InsurancePolicyTransaction</p>
            </td>

            <td data-label="Asset Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e58 ">
              <p style="margin-bottom:0;">AssetTransaction__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e52 ">
              <p style="margin-bottom:0;">InsurancePolicySurcharge</p>
            </td>

            <td data-label="Asset Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e58 ">
              <p style="margin-bottom:0;">PolicyPricingAdjustment__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e52 ">
              <p style="margin-bottom:0;">ProducerCommissions</p>
            </td>

            <td data-label="Asset Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e58 ">
              <p style="margin-bottom:0;">none</p>
            </td>

          </tr>
        </tbody>
      </table>

## InsurancePolicy Field Mapping

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e211">
              <p style="margin-bottom:0;">Insurance Policy Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e217">
              <p style="margin-bottom:0;">Insurance Policy Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e223">
              <p style="margin-bottom:0;">Asset Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e229">
              <p style="margin-bottom:0;">Asset Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e235">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">EffectiveDate</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Effective Date</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">EffectiveDate__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Effective Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Date/Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">ExpirationDate</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Expiration Date</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">ExpirationDate__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Expiration Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Date/Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">GrossWrittenPremium</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Gross Written Premium</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">TotalPremiumForTerm__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Total Premium for Term</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">NameInsuredId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Name Insured</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">AccountId</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Master-Detail(Account)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">OriginalExpirationDate</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Original Expiration Date</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">OriginalExpirationDate__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Original Expiration Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Date/Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">OriginalPolicyId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Original Policy Id</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">ExpiredPolicyAssetId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">ExpiredPolicyAssetId</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Lookup(Insurance Policy)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">ParentPolicyId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Parent Policy</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">ParentId</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Parent Asset</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Lookup(Insurance Policy)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">PaymentDueDate</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Payment Due Date</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">NextPaymentAmountDueDate__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Next Payment Amount Due Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Date/Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">PolicyTerm</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Policy Term</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">Term__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Term</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">PolicyType</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Policy Type</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">Type__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">PremiumAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Premium Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">StandardPremium__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Standard Premium</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">PremiumFrequency</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Premium Frequency</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">BillingFrequency__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Billing Frequency</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">PreviousPremium</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Previous Premium</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">PreviousVersionId__c.TotalAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">PreviousRenewalDate</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Previous Renewal Date</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">PreviousVersionId__c.EffectiveDate__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Date/Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">PriorPolicyId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Prior Policy</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">PreviousVersionId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Previous Version Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Lookup(Insurance Policy)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">ProducerId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Producer</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">PrimaryProducerId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Primary Producer</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Lookup(Producer)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">ProductId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">Product2Id</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Lookup(Product)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">RenewalDate</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Renewal Date</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">OriginalExpirationDate__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Original Expiration Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Date/Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">ServicingOffice</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Servicing Office</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">PrimaryProducerId__c.Address</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Address</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">SourceQuoteId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Source Quote</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">SourceQuoteId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Source Quote</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Lookup(Quote)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">SourceSystemIdentifier</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Source System Identifier</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">AssetReferenceId</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Text(255) (Unique Case Insensitive)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">StandardFeeAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Total Fee Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">TotalFeeAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Total Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Roll-Up Summary (SUM Insurance Policy Pricing Adjustment)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">StandardTaxAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Total Tax Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">TotalTaxAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Total Tax Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Roll-Up Summary (SUM Insurance Policy Pricing Adjustment)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">TermFeeAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Total Fee For Term</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">TotalFeeForTerm__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Total Fee For Term</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">TermPremium</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Total Premium For Term</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">TotalPremiumForTerm__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Total Premium For Term</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">TermTaxAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Total Tax For Term</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">TotalTaxForTerm__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Total Tax For Term</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">TotalSumInsured</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Total Sum Insured</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">TotalSumInsured__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Total Sum Insured</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e211 ">
              <p style="margin-bottom:0;">TotalStandardAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e217 ">
              <p style="margin-bottom:0;">Total Standard Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e223 ">
              <p style="margin-bottom:0;">TotalAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e229 ">
              <p style="margin-bottom:0;">Total Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e235 ">&nbsp;</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Insurance Policy Extension Package">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e1205">
              <p style="margin-bottom:0;">Insurance Policy Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e1211">
              <p style="margin-bottom:0;">Insurance Policy Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e1217">
              <p style="margin-bottom:0;">Asset Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e1223">
              <p style="margin-bottom:0;">Asset Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e1229">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1205 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1211 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1217 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1223 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1229 ">
              <p style="margin-bottom:0;">Long Text Area(131072)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1205 ">
              <p style="margin-bottom:0;">ContractLineItemId__c</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1211 ">
              <p style="margin-bottom:0;">ContractLineItemId</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1217 ">
              <p style="margin-bottom:0;">BenefitPlanId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1223 ">
              <p style="margin-bottom:0;">Plan</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1229 ">
              <p style="margin-bottom:0;">Lookup(Plan)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1205 ">
              <p style="margin-bottom:0;">ProductCode__c</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1211 ">
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1217 ">
              <p style="margin-bottom:0;">ProductCode__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1223 ">
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1229 ">
              <p style="margin-bottom:0;">Formula (Text)</p>
            </td>

          </tr>
        </tbody>
      </table>

## InsurancePolicyCoverage Field Mapping

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e1360">
              <p style="margin-bottom:0;">Insurance Policy Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e1366">
              <p style="margin-bottom:0;">Insurance Policy Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e1372">
              <p style="margin-bottom:0;">Asset Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e1378">
              <p style="margin-bottom:0;">Asset Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e1384">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1360 ">
              <p style="margin-bottom:0;">CoverageName</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1366 ">
              <p style="margin-bottom:0;">Coverage Name</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1372 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1378 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1384 ">
              <p style="margin-bottom:0;">Text(255)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1360 ">
              <p style="margin-bottom:0;">EffectiveDate</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1366 ">
              <p style="margin-bottom:0;">Effective Date</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1372 ">
              <p style="margin-bottom:0;">StartDate__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1378 ">
              <p style="margin-bottom:0;">Start Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1384 ">
              <p style="margin-bottom:0;">Date/Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1360 ">
              <p style="margin-bottom:0;">ExpirationDate</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1366 ">
              <p style="margin-bottom:0;">Expiration Date</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1372 ">
              <p style="margin-bottom:0;">EndDate__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1378 ">
              <p style="margin-bottom:0;">End Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1384 ">
              <p style="margin-bottom:0;">Date/Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1360 ">
              <p style="margin-bottom:0;">InsurancePolicyAssetId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1366 ">
              <p style="margin-bottom:0;">Insurance Policy Asset</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1372 ">
              <p style="margin-bottom:0;">AssetInsuredItemId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1378 ">
              <p style="margin-bottom:0;">Insured Item</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1384 ">
              <p style="margin-bottom:0;">Lookup(Insurance Policy Asset)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1360 ">
              <p style="margin-bottom:0;">InsurancePolicyId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1366 ">
              <p style="margin-bottom:0;">Insurance Policy</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1372 ">
              <p style="margin-bottom:0;">PolicyAssetId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1378 ">
              <p style="margin-bottom:0;">Policy</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1384 ">
              <p style="margin-bottom:0;">Master-Detail(Insurance Policy)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1360 ">
              <p style="margin-bottom:0;">InsurancePolicyParticipantId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1366 ">
              <p style="margin-bottom:0;">Insurance Policy ParticipantId</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1372 ">
              <p style="margin-bottom:0;">InsuredPartyRelationshipId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1378 ">
              <p style="margin-bottom:0;">Insured Party</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1384 ">
              <p style="margin-bottom:0;">Lookup(Insurance Policy Participant)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1360 ">
              <p style="margin-bottom:0;">PremiumAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1366 ">
              <p style="margin-bottom:0;">Premium Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1372 ">
              <p style="margin-bottom:0;">TotalProratedAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1378 ">
              <p style="margin-bottom:0;">Total Prorated Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1384 ">
              <p style="margin-bottom:0;">Formula (Currency)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1360 ">
              <p style="margin-bottom:0;">StandardFeeAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1366 ">
              <p style="margin-bottom:0;">FeeAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1372 ">
              <p style="margin-bottom:0;">FeeAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1378 ">
              <p style="margin-bottom:0;">Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1384 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1360 ">
              <p style="margin-bottom:0;">StandardPremiumAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1366 ">
              <p style="margin-bottom:0;">Standard Premium Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1372 ">
              <p style="margin-bottom:0;">PremiumAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1378 ">
              <p style="margin-bottom:0;">Premium</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1384 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1360 ">
              <p style="margin-bottom:0;">StandardTaxAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1366 ">
              <p style="margin-bottom:0;">TaxAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1372 ">
              <p style="margin-bottom:0;">TaxAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1378 ">
              <p style="margin-bottom:0;">Tax Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1384 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1360 ">
              <p style="margin-bottom:0;">TermFeeAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1366 ">
              <p style="margin-bottom:0;">Term Fee Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1372 ">
              <p style="margin-bottom:0;">ProratedFeeAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1378 ">
              <p style="margin-bottom:0;">Prorated Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1384 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1360 ">
              <p style="margin-bottom:0;">TermPremiumAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1366 ">
              <p style="margin-bottom:0;">Term Premium Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1372 ">
              <p style="margin-bottom:0;">ProRatedPremiumAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1378 ">
              <p style="margin-bottom:0;">Prorated Premium</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1384 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1360 ">
              <p style="margin-bottom:0;">TermTaxAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1366 ">
              <p style="margin-bottom:0;">Term Tax Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1372 ">
              <p style="margin-bottom:0;">ProratedTaxAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1378 ">
              <p style="margin-bottom:0;">Prorated Tax Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1384 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1360 ">
              <p style="margin-bottom:0;">TotalStandardAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1366 ">
              <p style="margin-bottom:0;">Total Standard Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1372 ">
              <p style="margin-bottom:0;">TotalAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1378 ">
              <p style="margin-bottom:0;">Total Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1384 ">
              <p style="margin-bottom:0;">Formula (Currency)</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Insurance Policy Extension Package">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e1873">
              <p style="margin-bottom:0;">Insurance Policy Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e1879">
              <p style="margin-bottom:0;">Insurance Policy Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e1885">
              <p style="margin-bottom:0;">Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e1891">
              <p style="margin-bottom:0;">Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e1897">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1873 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Insurance Policy Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1879 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1885 ">
              <p style="margin-bottom:0;">AttributeSelectedValues__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1891 ">
              <p style="margin-bottom:0;">AttributeSelectedValues</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1897 ">
              <p style="margin-bottom:0;">Long Text Area(131072)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1873 ">
              <p style="margin-bottom:0;">Product2Id__c</p>
            </td>

            <td data-label="Insurance Policy Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1879 ">
              <p style="margin-bottom:0;">Product2Id</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1885 ">
              <p style="margin-bottom:0;">Product2Id__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1891 ">
              <p style="margin-bottom:0;">Coverage Spec</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1897 ">
              <p style="margin-bottom:0;">Lookup(Product)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1873 ">
              <p style="margin-bottom:0;">ProductChildItemId__c</p>
            </td>

            <td data-label="Insurance Policy Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1879 ">
              <p style="margin-bottom:0;">ProductChildItemId</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1885 ">
              <p style="margin-bottom:0;">ProductChildItemId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1891 ">
              <p style="margin-bottom:0;">Policy Coverage Spec</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e1897 ">
              <p style="margin-bottom:0;">Lookup(Product Child Item)</p>
            </td>

          </tr>
        </tbody>
      </table>

## InsurancePolicyAsset Field Mapping

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e2028">
              <p style="margin-bottom:0;">Insurance Policy Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e2034">
              <p style="margin-bottom:0;">Insurance Policy Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e2040">
              <p style="margin-bottom:0;">Asset Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e2046">
              <p style="margin-bottom:0;">Asset Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e2052">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2028 ">
              <p style="margin-bottom:0;">AssetName</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2034 ">
              <p style="margin-bottom:0;">AssetName</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2040 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2046 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2052 ">
              <p style="margin-bottom:0;">Text(255)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2028 ">
              <p style="margin-bottom:0;">InsurancePolicyId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2034 ">
              <p style="margin-bottom:0;">InsurancePolicy</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2040 ">
              <p style="margin-bottom:0;">PolicyAssetId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2046 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2052 ">
              <p style="margin-bottom:0;">Master-Detail(Insurance Policy)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2028 ">
              <p style="margin-bottom:0;">PremiumAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2034 ">
              <p style="margin-bottom:0;">Premium Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2040 ">
              <p style="margin-bottom:0;">TotalProratedAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2046 ">
              <p style="margin-bottom:0;">Policy</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2052 ">
              <p style="margin-bottom:0;">Formula(Currency)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2028 ">
              <p style="margin-bottom:0;">PrimaryPolicyParticipantId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2034 ">
              <p style="margin-bottom:0;">Primary Policy ParticipantId</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2040 ">
              <p style="margin-bottom:0;">PrimaryInsuredPartyRelationshipId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2046 ">
              <p style="margin-bottom:0;">Held Product Relationship</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2052 ">
              <p style="margin-bottom:0;">Lookup(Insurance Policy Participant)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2028 ">
              <p style="margin-bottom:0;">StandardFeeAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2034 ">
              <p style="margin-bottom:0;">Fee Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2040 ">
              <p style="margin-bottom:0;">FeeAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2046 ">
              <p style="margin-bottom:0;">Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2052 ">
              <p style="margin-bottom:0;">Currency(16,2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2028 ">
              <p style="margin-bottom:0;">StandardPremiumAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2034 ">
              <p style="margin-bottom:0;">PremiumAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2040 ">
              <p style="margin-bottom:0;">PremiumAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2046 ">
              <p style="margin-bottom:0;">Premium</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2052 ">
              <p style="margin-bottom:0;">Currency(16,2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2028 ">
              <p style="margin-bottom:0;">StandardTaxAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2034 ">
              <p style="margin-bottom:0;">TaxAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2040 ">
              <p style="margin-bottom:0;">TaxAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2046 ">
              <p style="margin-bottom:0;">Tax Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2052 ">
              <p style="margin-bottom:0;">Currency(16,2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2028 ">
              <p style="margin-bottom:0;">TermFeeAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2034 ">
              <p style="margin-bottom:0;">Term Fee Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2040 ">
              <p style="margin-bottom:0;">ProratedFeeAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2046 ">
              <p style="margin-bottom:0;">Prorated Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2052 ">
              <p style="margin-bottom:0;">Currency(16,2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2028 ">
              <p style="margin-bottom:0;">TermPremiumAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2034 ">
              <p style="margin-bottom:0;">Term Premium Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2040 ">
              <p style="margin-bottom:0;">ProRatedPremiumAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2046 ">
              <p style="margin-bottom:0;">Prorated Premium</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2052 ">
              <p style="margin-bottom:0;">Currency(16,2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2028 ">
              <p style="margin-bottom:0;">TermTaxAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2034 ">
              <p style="margin-bottom:0;">Term Tax Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2040 ">
              <p style="margin-bottom:0;">ProratedTaxAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2046 ">
              <p style="margin-bottom:0;">Prorated Tax Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2052 ">
              <p style="margin-bottom:0;">Currency(16,2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2028 ">
              <p style="margin-bottom:0;">TotalStandardAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2034 ">
              <p style="margin-bottom:0;">Total Standard Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2040 ">
              <p style="margin-bottom:0;">TotalAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2046 ">
              <p style="margin-bottom:0;">Total Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2052 ">
              <p style="margin-bottom:0;">Lookup(User Record Access)</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Insurance Policy Extension Package">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e2445">
              <p style="margin-bottom:0;">Insurance Policy Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e2451">
              <p style="margin-bottom:0;">Insurance Policy Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e2457">
              <p style="margin-bottom:0;">Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e2463">
              <p style="margin-bottom:0;">Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e2469">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2445 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Insurance Policy Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2451 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2457 ">
              <p style="margin-bottom:0;">AttributeSelectedValues__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2463 ">
              <p style="margin-bottom:0;">AttributeSelectedValues</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2469 ">
              <p style="margin-bottom:0;">Long Text Area(131072)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2445 ">
              <p style="margin-bottom:0;">Product2Id__c</p>
            </td>

            <td data-label="Insurance Policy Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2451 ">
              <p style="margin-bottom:0;">Product2Id</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2457 ">
              <p style="margin-bottom:0;">Product2Id__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2463 ">
              <p style="margin-bottom:0;">Insured Item Spec</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2469 ">
              <p style="margin-bottom:0;">Lookup(Product)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2445 ">
              <p style="margin-bottom:0;">ProductChildItemId__c</p>
            </td>

            <td data-label="Insurance Policy Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2451 ">
              <p style="margin-bottom:0;">ProductChildItemId</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2457 ">
              <p style="margin-bottom:0;">ProductChildItemId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2463 ">
              <p style="margin-bottom:0;">Policy Insured Item Spec</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2469 ">
              <p style="margin-bottom:0;">Lookup(Product Child Item)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2445 ">
              <p style="margin-bottom:0;">RecordTypeName__c</p>
            </td>

            <td data-label="Insurance Policy Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2451 ">
              <p style="margin-bottom:0;">RecordTypeName</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2457 ">
              <p style="margin-bottom:0;">RecordTypeName__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2463 ">
              <p style="margin-bottom:0;">Product Record Type Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2469 ">
              <p style="margin-bottom:0;">Formula (Text)</p>
            </td>

          </tr>
        </tbody>
      </table>

## InsurancePolicyParticipant Field Mapping

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e2634">
              <p style="margin-bottom:0;">Insurance Policy Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e2640">
              <p style="margin-bottom:0;">Insurance Policy Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e2646">
              <p style="margin-bottom:0;">Asset Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e2652">
              <p style="margin-bottom:0;">Asset Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e2658">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2634 ">
              <p style="margin-bottom:0;">InsurancePolicyId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2640 ">
              <p style="margin-bottom:0;">InsurancePolicy</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2646 ">
              <p style="margin-bottom:0;">AssetId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2652 ">
              <p style="margin-bottom:0;">Held Product</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2658 ">
              <p style="margin-bottom:0;">Master-Detail(Insurance Policy)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2634 ">
              <p style="margin-bottom:0;">PrimaryParticipantAccountId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2640 ">
              <p style="margin-bottom:0;">PrimaryParticipantAccount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2646 ">
              <p style="margin-bottom:0;">PartyAccountId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2652 ">
              <p style="margin-bottom:0;">Account Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2658 ">
              <p style="margin-bottom:0;">Lookup(Account)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2634 ">
              <p style="margin-bottom:0;">PrimaryParticipantContactId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2640 ">
              <p style="margin-bottom:0;">PrimaryParticipantContact</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2646 ">
              <p style="margin-bottom:0;">PartyContactId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2652 ">
              <p style="margin-bottom:0;">Contact Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2658 ">
              <p style="margin-bottom:0;">Lookup(Contact)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2634 ">
              <p style="margin-bottom:0;">RelationshipToInsured</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2640 ">
              <p style="margin-bottom:0;">RelationshipToInsured</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2646 ">
              <p style="margin-bottom:0;">RelationshipToInsured__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2652 ">
              <p style="margin-bottom:0;">Relationship to Insured</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2658 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2634 ">
              <p style="margin-bottom:0;">Role</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2640 ">
              <p style="margin-bottom:0;">Role</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2646 ">
              <p style="margin-bottom:0;">PartyRelationshipTypeId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2652 ">
              <p style="margin-bottom:0;">Relationship Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2658 ">
              <p style="margin-bottom:0;">Picklist (Multi-Select)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2634 ">
              <p style="margin-bottom:0;">StandardFeeAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2640 ">
              <p style="margin-bottom:0;">FeeAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2646 ">
              <p style="margin-bottom:0;">FeeAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2652 ">
              <p style="margin-bottom:0;">Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2658 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2634 ">
              <p style="margin-bottom:0;">StandardPremiumAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2640 ">
              <p style="margin-bottom:0;">PremiumAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2646 ">
              <p style="margin-bottom:0;">PremiumAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2652 ">
              <p style="margin-bottom:0;">Premium</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2658 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2634 ">
              <p style="margin-bottom:0;">StandardTaxAmount.</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2640 ">
              <p style="margin-bottom:0;">TaxAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2646 ">
              <p style="margin-bottom:0;">TaxAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2652 ">
              <p style="margin-bottom:0;">Tax Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2658 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2634 ">
              <p style="margin-bottom:0;">TermFeeAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2640 ">
              <p style="margin-bottom:0;">Term Fee Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2646 ">
              <p style="margin-bottom:0;">ProratedFeeAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2652 ">
              <p style="margin-bottom:0;">Prorated Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2658 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2634 ">
              <p style="margin-bottom:0;">TermPremiumAmount.</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2640 ">
              <p style="margin-bottom:0;">Term Premium Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2646 ">
              <p style="margin-bottom:0;">ProRatedPremiumAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2652 ">
              <p style="margin-bottom:0;">Prorated Premium</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2658 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2634 ">
              <p style="margin-bottom:0;">TermTaxAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2640 ">
              <p style="margin-bottom:0;">Term Tax Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2646 ">
              <p style="margin-bottom:0;">ProratedTaxAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2652 ">
              <p style="margin-bottom:0;">Prorated Tax Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2658 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2634 ">
              <p style="margin-bottom:0;">TotalStandardAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2640 ">
              <p style="margin-bottom:0;">Total Standard Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2646 ">
              <p style="margin-bottom:0;">TotalAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2652 ">
              <p style="margin-bottom:0;">Total Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2658 ">
              <p style="margin-bottom:0;">Formula (Currency)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2634 ">
              <p style="margin-bottom:0;">TotalTermAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2640 ">
              <p style="margin-bottom:0;">Total Term Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2646 ">
              <p style="margin-bottom:0;">TotalProratedAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2652 ">
              <p style="margin-bottom:0;">Total Prorated Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e2658 ">
              <p style="margin-bottom:0;">Formula (Currency)</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Insurance Policy Extension Package">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3118">
              <p style="margin-bottom:0;">Insurance Policy Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3124">
              <p style="margin-bottom:0;">Insurance Policy Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3130">
              <p style="margin-bottom:0;">Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3136">
              <p style="margin-bottom:0;">Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3142">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3118 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Insurance Policy Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3124 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3130 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3136 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3142 ">
              <p style="margin-bottom:0;">Long Text Area(131072)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3118 ">
              <p style="margin-bottom:0;">InsuredPartySpecId__c</p>
            </td>

            <td data-label="Insurance Policy Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3124 ">
              <p style="margin-bottom:0;">InsuredPartySpecId</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3130 ">
              <p style="margin-bottom:0;">InsuredPartySpecId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3136 ">
              <p style="margin-bottom:0;">Insured Party Spec Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3142 ">
              <p style="margin-bottom:0;">Lookup(Product)</p>
            </td>

          </tr>
        </tbody>
      </table>

## InsurancePolicyMemberAsset Field Mapping

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3240">
              <p style="margin-bottom:0;">Insurance Policy Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3246">
              <p style="margin-bottom:0;">Insurance Policy Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3252">
              <p style="margin-bottom:0;">Asset Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3258">
              <p style="margin-bottom:0;">Asset Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3264">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3240 ">
              <p style="margin-bottom:0;">InsurancePolicyAssetId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3246 ">
              <p style="margin-bottom:0;">InsurancePolicyAsset</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3252 ">
              <p style="margin-bottom:0;">InsuredItemId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3258 ">
              <p style="margin-bottom:0;">Insured Item</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3264 ">
              <p style="margin-bottom:0;">Master-Detail(Insurance Policy Asset)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3240 ">
              <p style="margin-bottom:0;">InsurancePolicyId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3246 ">
              <p style="margin-bottom:0;">InsurancePolicyId</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3252 ">
              <p style="margin-bottom:0;">AssetId</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3258 ">
              <p style="margin-bottom:0;">Asset Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3264 ">
              <p style="margin-bottom:0;">Formula (Text)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3240 ">
              <p style="margin-bottom:0;">InsurancePolicyParticipantId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3246 ">
              <p style="margin-bottom:0;">InsurancePolicyParticipant</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3252 ">
              <p style="margin-bottom:0;">InsuredPartyId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3258 ">
              <p style="margin-bottom:0;">Held Product Relationship</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3264 ">
              <p style="margin-bottom:0;">Lookup(Insurance Policy Participant)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3240 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3246 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3252 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3258 ">
              <p style="margin-bottom:0;">Insured Item Party Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3264 ">
              <p style="margin-bottom:0;">Auto Number</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Insurance Policy Extension Package">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3425">
              <p style="margin-bottom:0;">Insurance Policy Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3431">
              <p style="margin-bottom:0;">Insurance Policy Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3437">
              <p style="margin-bottom:0;">Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3443">
              <p style="margin-bottom:0;">Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3449">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3425 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Insurance Policy Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3431 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3437 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3443 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3449 ">
              <p style="margin-bottom:0;">Long Text Area(131072)</p>
            </td>

          </tr>
        </tbody>
      </table>

## InsurancePolicyTransaction Field Mapping

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3514">
              <p style="margin-bottom:0;">Insurance Policy Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3520">
              <p style="margin-bottom:0;">Insurance Policy Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3526">
              <p style="margin-bottom:0;">Asset Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3532">
              <p style="margin-bottom:0;">Asset Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3538">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3514 ">
              <p style="margin-bottom:0;">Insurance Policy</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3520 ">
              <p style="margin-bottom:0;">InsurancePolicyId</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3526 ">
              <p style="margin-bottom:0;">AssetId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3532 ">
              <p style="margin-bottom:0;">Held Product</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3538 ">
              <p style="margin-bottom:0;">Master-Detail(Insurance Policy)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3514 ">
              <p style="margin-bottom:0;">Parent Transaction</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3520 ">
              <p style="margin-bottom:0;">ParentTransactionId</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3526 ">
              <p style="margin-bottom:0;">TransactionId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3532 ">
              <p style="margin-bottom:0;">Transaction Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3538 ">
              <p style="margin-bottom:0;">Lookup(Insurance Policy Transaction)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3514 ">
              <p style="margin-bottom:0;">Transaction Amount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3520 ">
              <p style="margin-bottom:0;">TransactionAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3526 ">
              <p style="margin-bottom:0;">Amount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3532 ">
              <p style="margin-bottom:0;">Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3538 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3514 ">
              <p style="margin-bottom:0;">Transaction Effective Date</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3520 ">
              <p style="margin-bottom:0;">TransactionEffectiveDate</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3526 ">
              <p style="margin-bottom:0;">TransactionDate__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3532 ">
              <p style="margin-bottom:0;">Transaction Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3538 ">
              <p style="margin-bottom:0;">Date/Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3514 ">
              <p style="margin-bottom:0;">Transaction Fee</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3520 ">
              <p style="margin-bottom:0;">TransactionFeeAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3526 ">
              <p style="margin-bottom:0;">FeeAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3532 ">
              <p style="margin-bottom:0;">Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3538 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3514 ">
              <p style="margin-bottom:0;">Transaction Number</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3520 ">
              <p style="margin-bottom:0;">TransactionNumber</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3526 ">
              <p style="margin-bottom:0;">TransactionNumber__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3532 ">
              <p style="margin-bottom:0;">Transaction Number</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3538 ">
              <p style="margin-bottom:0;">Text(255)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3514 ">
              <p style="margin-bottom:0;">Transaction Posted Date</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3520 ">
              <p style="margin-bottom:0;">TransactionPostedDate</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3526 ">
              <p style="margin-bottom:0;">PostDate__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3532 ">
              <p style="margin-bottom:0;">Post Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3538 ">
              <p style="margin-bottom:0;">Date/Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3514 ">
              <p style="margin-bottom:0;">Transaction Tax</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3520 ">
              <p style="margin-bottom:0;">TransactionTaxAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3526 ">
              <p style="margin-bottom:0;">TaxAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3532 ">
              <p style="margin-bottom:0;">Tax Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3538 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3514 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3520 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3526 ">
              <p style="margin-bottom:0;">Type__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3532 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3538 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
        </tbody>
      </table>

## InsurancePolicySurcharge Field Mapping

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3868">
              <p style="margin-bottom:0;">Insurance Policy Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3874">
              <p style="margin-bottom:0;">Insurance Policy Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3880">
              <p style="margin-bottom:0;">Asset Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3886">
              <p style="margin-bottom:0;">Asset Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e3892">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3868 ">
              <p style="margin-bottom:0;">SurchargeAmount</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3874 ">
              <p style="margin-bottom:0;">Surcharge Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3880 ">
              <p style="margin-bottom:0;">Amount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3886 ">
              <p style="margin-bottom:0;">Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3892 ">
              <p style="margin-bottom:0;">Currency</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3868 ">
              <p style="margin-bottom:0;">ApplicableObjectType</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3874 ">
              <p style="margin-bottom:0;">Applicable Object Type</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3880 ">
              <p style="margin-bottom:0;">ApplicableItemType__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3886 ">
              <p style="margin-bottom:0;">Applicable Item Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3892 ">
              <p style="margin-bottom:0;">Picklist(static)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3868 ">
              <p style="margin-bottom:0;">InsurancePolicyId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3874 ">
              <p style="margin-bottom:0;">Insurance Policy</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3880 ">
              <p style="margin-bottom:0;">AssetId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3886 ">
              <p style="margin-bottom:0;">Asset</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3892 ">
              <p style="margin-bottom:0;">MasterDetail</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3868 ">
              <p style="margin-bottom:0;">InsurancePolicyAssetId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3874 ">
              <p style="margin-bottom:0;">Insurance Policy Asset</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3880 ">
              <p style="margin-bottom:0;">AssetInsuredItemId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3886 ">
              <p style="margin-bottom:0;">Insured Item</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3892 ">
              <p style="margin-bottom:0;">Lookup</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3868 ">
              <p style="margin-bottom:0;">InsurancePolicyCoverageId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3874 ">
              <p style="margin-bottom:0;">Insurance Policy Coverage</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3880 ">
              <p style="margin-bottom:0;">AssetCoverageId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3886 ">
              <p style="margin-bottom:0;">Coverage</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3892 ">
              <p style="margin-bottom:0;">Lookup</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3868 ">
              <p style="margin-bottom:0;">InsurancePolicyParticipantId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3874 ">
              <p style="margin-bottom:0;">Insurance Policy Participant</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3880 ">
              <p style="margin-bottom:0;">AssetPartyRelationshipId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3886 ">
              <p style="margin-bottom:0;">Party Relationship</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3892 ">
              <p style="margin-bottom:0;">Lookup</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3868 ">
              <p style="margin-bottom:0;">InsurancePolicyTransactionId</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3874 ">
              <p style="margin-bottom:0;">Insurance Policy Transaction</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3880 ">
              <p style="margin-bottom:0;">AssetTransactionId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3886 ">
              <p style="margin-bottom:0;">Transaction</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3892 ">
              <p style="margin-bottom:0;">Lookup</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3868 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Insurance Policy Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3874 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3880 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3886 ">
              <p style="margin-bottom:0;">Tax/Fee Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e3892 ">
              <p style="margin-bottom:0;">Name (Text)</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Insurance Policy Extension Package">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e4186">
              <p style="margin-bottom:0;">Insurance Policy Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e4192">
              <p style="margin-bottom:0;">Insurance Policy Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e4198">
              <p style="margin-bottom:0;">Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e4204">
              <p style="margin-bottom:0;">Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d204612e4210">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4186 ">
              <p style="margin-bottom:0;">AdjustmentType__c</p>
            </td>

            <td data-label="Insurance Policy Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4192 ">&nbsp;</td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4198 ">
              <p style="margin-bottom:0;">AdjustmentType__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4204 ">
              <p style="margin-bottom:0;">Adjustment Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4210 ">
              <p style="margin-bottom:0;">Text(255)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4186 ">
              <p style="margin-bottom:0;">PriceListEntryId__c</p>
            </td>

            <td data-label="Insurance Policy Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4192 ">&nbsp;</td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4198 ">
              <p style="margin-bottom:0;">PriceListEntryId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4204 ">
              <p style="margin-bottom:0;">Tax/Fee Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4210 ">
              <p style="margin-bottom:0;">Lookup(Product Tax and Fee)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4186 ">
              <p style="margin-bottom:0;">PriceListEntryName__c</p>
            </td>

            <td data-label="Insurance Policy Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4192 ">&nbsp;</td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4198 ">
              <p style="margin-bottom:0;">PriceListEntryName__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4204 ">
              <p style="margin-bottom:0;">Tax/Fee Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4210 ">
              <p style="margin-bottom:0;">Formula (Text)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Insurance Policy Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4186 ">
              <p style="margin-bottom:0;">IsRefundable_c</p>
            </td>

            <td data-label="Insurance Policy Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4192 ">&nbsp;</td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4198 ">
              <p style="margin-bottom:0;">IsTaxAndFeeRefundable__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4204 ">
              <p style="margin-bottom:0;">Refundable</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d204612e4210 ">
              <p style="margin-bottom:0;">Checkbox</p>
            </td>

          </tr>
        </tbody>
      </table>