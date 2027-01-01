---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 414ae4726178ab43ac20c683dd26dff71e27291603aea0fbed242b532e90211e
title: Insurance Industries Extension to Insurance Policy Object Model Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_vlocity_fsc_extension_to_insurance_policy_harmonizedobject_catalog_598366.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_fsc_extension_to_insurance_policy_harmonizedobject_catalog_598366.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ce8252153bee20cc8daa55279f9871d8a6971c2a3bf1b9028d23c0c0a07f800
description: Learn how fields in the Insurance Industries Extension object model correspond to fields in the Insurance Policy object model. Use these field mappings when you create scripts that move insurance policy data from one model to the other.
products:
  - Insurance
release: "264"
---
# Insurance Industries Extension to Insurance Policy Object Model Mapping

Learn how fields in the Insurance Industries Extension object model correspond to fields in the Insurance Policy object model. Use these field mappings when you create scripts that move insurance policy data from one model to the other.

Get a head start on data migration using template scripts based on these mappings. Add custom fields to these scripts if necessary.

- [FSC Extension to FSC Core Insurance Policy Mapping Scripts](https://volt.my.salesforce.com/sfc/p/o0000000ikm8/a/3m000000nwxt/tq9k2miunezctdgj3hsekrwywxxpmil_gn69lbkucsg)
- [FSC Extension to FSC Core Insurance Policy Mappings in CSV Format](https://volt.my.salesforce.com/sfc/p/o0000000ikm8/a/3m000000nwyg/k78hixc5zsbm0owfw1zipu5dkcbwpgpqfkmm3chyl.g)

## Harmonized Objects

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e68">
              <p style="margin-bottom:0;">FSC Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e74">
              <p style="margin-bottom:0;"> Vlocity FSC Extension Object</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e68 ">
              <p style="margin-bottom:0;">InsurancePolicy</p>
            </td>

            <td data-label="Vlocity FSC Extension Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e74 ">
              <p style="margin-bottom:0;">InsurancePolicy</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e68 ">
              <p style="margin-bottom:0;">InsurancePolicyCoverage</p>
            </td>

            <td data-label="Vlocity FSC Extension Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e74 ">
              <p style="margin-bottom:0;">InsurancePolicyCoverage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e68 ">
              <p style="margin-bottom:0;">InsurancePolicyAsset</p>
            </td>

            <td data-label="Vlocity FSC Extension Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e74 ">
              <p style="margin-bottom:0;">InsurancePolicyAsset</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e68 ">
              <p style="margin-bottom:0;">InsurancePolicyParticipant</p>
            </td>

            <td data-label="Vlocity FSC Extension Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e74 ">
              <p style="margin-bottom:0;">InsurancePolicyParticipant</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e68 ">
              <p style="margin-bottom:0;">InsurancePolicyMemberAsset</p>
            </td>

            <td data-label="Vlocity FSC Extension Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e74 ">
              <p style="margin-bottom:0;">InsurancePolicyMemberAsset</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e68 ">
              <p style="margin-bottom:0;">InsurancePolicyTransaction</p>
            </td>

            <td data-label="Vlocity FSC Extension Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e74 ">
              <p style="margin-bottom:0;">InsurancePolicyTransaction_c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e68 ">
              <p style="margin-bottom:0;">InsurancePolicySurcharge</p>
            </td>

            <td data-label="Vlocity FSC Extension Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e74 ">
              <p style="margin-bottom:0;">InsurancePolicyPricingAdjustment__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e68 ">
              <p style="margin-bottom:0;">ProducerCommissions</p>
            </td>

            <td data-label="Vlocity FSC Extension Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e74 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e227">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e233">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e239">
              <p style="margin-bottom:0;"> Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e245">
              <p style="margin-bottom:0;"> Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e251">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">GrossWrittenPremium</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Gross Written Premium</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">TotalAmountForTerm__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">
              <p style="margin-bottom:0;">Total Amount for Term</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">OriginalEffectiveDate</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Original Effective Date</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">OriginalEffectiveDate__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">
              <p style="margin-bottom:0;">Original Effective Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Date/Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">OriginalExpirationDate</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Original Expiration Date</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">OriginalExpirationDate__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">
              <p style="margin-bottom:0;">Original Expiration Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Date/Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">OriginalPolicyId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Original Policy Id</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">OriginalPolicyId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">
              <p style="margin-bottom:0;">Original Policy</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Lookup(Insurance Policy)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">PaidToDate</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Paid To Date</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">PaidToDate__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">
              <p style="margin-bottom:0;">Policy Paid To Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">PolicyTerm</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Policy Term</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">PolicyTerm__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">
              <p style="margin-bottom:0;">Policy Term</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">PremiumCalculationMethod</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Premium Calculation Method</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">PremiumCalculationMethod__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">
              <p style="margin-bottom:0;">Premium Calculation Method</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">PremiumPaymentType</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Premium Payment Type</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">PremiumPaymentType__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">
              <p style="margin-bottom:0;">Premium Payment Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">StandardFeeAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Total Fee Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">TotalFeeAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">
              <p style="margin-bottom:0;">Total Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Roll-Up Summary (SUM Insurance Policy Pricing Adjustment)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">StandardPremiumAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Premium Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">PremiumAmount</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">
              <p style="margin-bottom:0;">Standard Premium</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">StandardTaxAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Total Tax Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">TotalTaxAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">
              <p style="margin-bottom:0;">Total Tax Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Roll-Up Summary (SUM Insurance Policy Pricing Adjustment)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">TermFeeAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Total Fee For Term</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">TotalFeeForTerm__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">
              <p style="margin-bottom:0;">Total Fee for Term</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">TermPremiumAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Total Premium For Term</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">TotalPremiumForTerm_c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">
              <p style="margin-bottom:0;">Total Premium For Term</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">TermTaxAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Total Tax For Term</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">TotalTaxForTerm__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">
              <p style="margin-bottom:0;">Total Tax for Term</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">TotalSumInsured</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Total Sum Insured</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">TotalSumInsured__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e227 ">
              <p style="margin-bottom:0;">TotalStandardAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e233 ">
              <p style="margin-bottom:0;">Total Standard Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e239 ">
              <p style="margin-bottom:0;">TotalAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e245 ">
              <p style="margin-bottom:0;">Total Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e251 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="FSC Extension Package">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e806">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e812">
              <p style="margin-bottom:0;">FSC Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e818">
              <p style="margin-bottom:0;">Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e824">
              <p style="margin-bottom:0;">Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e830">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e806 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e812 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e818 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e824 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e830 ">
              <p style="margin-bottom:0;">Long Text Area(131072)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e806 ">
              <p style="margin-bottom:0;">ContractLineItemId__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e812 ">
              <p style="margin-bottom:0;">ContractLineItemId</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e818 ">
              <p style="margin-bottom:0;">BenefitPlanId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e824 ">
              <p style="margin-bottom:0;">Plan</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e830 ">
              <p style="margin-bottom:0;">Lookup(Plan)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e806 ">
              <p style="margin-bottom:0;">ProductCode__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e812 ">
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e818 ">
              <p style="margin-bottom:0;">ProductCode__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e824 ">
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e830 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e961">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e967">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e973">
              <p style="margin-bottom:0;"> Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e979">
              <p style="margin-bottom:0;"> Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e985">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e961 ">
              <p style="margin-bottom:0;">PremiumAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e967 ">
              <p style="margin-bottom:0;">Premium Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e973 ">
              <p style="margin-bottom:0;">TotalProratedAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e979 ">
              <p style="margin-bottom:0;">Total Prorated Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e985 ">
              <p style="margin-bottom:0;">Formula (Currency)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e961 ">
              <p style="margin-bottom:0;">StandardFeeAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e967 ">
              <p style="margin-bottom:0;">FeeAmount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e973 ">
              <p style="margin-bottom:0;">FeeAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e979 ">
              <p style="margin-bottom:0;">Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e985 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e961 ">
              <p style="margin-bottom:0;">StandardPremiumAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e967 ">
              <p style="margin-bottom:0;">Standard Premium Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e973 ">
              <p style="margin-bottom:0;">PremiumAmount</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e979 ">
              <p style="margin-bottom:0;">Premium Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e985 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e961 ">
              <p style="margin-bottom:0;">StandardTaxAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e967 ">
              <p style="margin-bottom:0;">TaxAmount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e973 ">
              <p style="margin-bottom:0;">TaxAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e979 ">
              <p style="margin-bottom:0;">Tax Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e985 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e961 ">
              <p style="margin-bottom:0;">TermFeeAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e967 ">
              <p style="margin-bottom:0;">Term Fee Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e973 ">
              <p style="margin-bottom:0;">ProratedFeeAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e979 ">
              <p style="margin-bottom:0;">Prorated Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e985 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e961 ">
              <p style="margin-bottom:0;">TermPremiumAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e967 ">
              <p style="margin-bottom:0;">Term Premium Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e973 ">
              <p style="margin-bottom:0;">ProratedPremiumAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e979 ">
              <p style="margin-bottom:0;">Prorated Premium Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e985 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e961 ">
              <p style="margin-bottom:0;">TermTaxAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e967 ">
              <p style="margin-bottom:0;">Term Tax Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e973 ">
              <p style="margin-bottom:0;">ProratedTaxAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e979 ">
              <p style="margin-bottom:0;">Prorated Tax Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e985 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e961 ">
              <p style="margin-bottom:0;">TotalStandardAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e967 ">
              <p style="margin-bottom:0;">Total Standard Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e973 ">
              <p style="margin-bottom:0;">TotalAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e979 ">
              <p style="margin-bottom:0;">Total Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e985 ">
              <p style="margin-bottom:0;">Formula (Currency)</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="FSC Extension Package">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e1279">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e1285">
              <p style="margin-bottom:0;">FSC Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e1291">
              <p style="margin-bottom:0;">Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e1297">
              <p style="margin-bottom:0;">Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e1303">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1279 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1285 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1291 ">
              <p style="margin-bottom:0;">AttributeSelectedValues__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1297 ">
              <p style="margin-bottom:0;">AttributeSelectedValues</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1303 ">
              <p style="margin-bottom:0;">Long Text Area(131072)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1279 ">
              <p style="margin-bottom:0;">Product2Id__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1285 ">
              <p style="margin-bottom:0;">Product2Id</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1291 ">
              <p style="margin-bottom:0;">Product2Id__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1297 ">
              <p style="margin-bottom:0;">Coverage Spec</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1303 ">
              <p style="margin-bottom:0;">Lookup(Product)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1279 ">
              <p style="margin-bottom:0;">ProductChildItemId__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1285 ">
              <p style="margin-bottom:0;">ProductChildItemId</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1291 ">
              <p style="margin-bottom:0;">ProductChildItemId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1297 ">
              <p style="margin-bottom:0;">Policy Coverage Spec</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1303 ">
              <p style="margin-bottom:0;">Lookup(Product Child Item)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1279 ">
              <p style="margin-bottom:0;">ProductCode__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1285 ">
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1291 ">&nbsp;</td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1297 ">
              <p style="margin-bottom:0;">Product Code</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1303 ">
              <p style="margin-bottom:0;">Formula (Text)</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e1463">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e1469">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e1475">
              <p style="margin-bottom:0;"> Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e1481">
              <p style="margin-bottom:0;"> Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e1487">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1463 ">
              <p style="margin-bottom:0;">AssetName</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1469 ">
              <p style="margin-bottom:0;">AssetName</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1475 ">
              <p style="margin-bottom:0;">AssetName__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1481 ">
              <p style="margin-bottom:0;">Asset Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1487 ">
              <p style="margin-bottom:0;">Text(255)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1463 ">
              <p style="margin-bottom:0;">PremiumAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1469 ">
              <p style="margin-bottom:0;">Premium Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1475 ">
              <p style="margin-bottom:0;">TotalProratedAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1481 ">
              <p style="margin-bottom:0;">Total Prorated Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1487 ">
              <p style="margin-bottom:0;">Formula (Currency)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1463 ">
              <p style="margin-bottom:0;">PrimaryPolicyParticipantId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1469 ">
              <p style="margin-bottom:0;">Primary Policy ParticipantId</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1475 ">
              <p style="margin-bottom:0;">PrimaryPolicyParticipantId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1481 ">
              <p style="margin-bottom:0;">Primary Policy ParticipantId</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1487 ">
              <p style="margin-bottom:0;">Lookup(Insurance Policy Participant)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1463 ">
              <p style="margin-bottom:0;">StandardFeeAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1469 ">
              <p style="margin-bottom:0;">FeeAmount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1475 ">
              <p style="margin-bottom:0;">FeeAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1481 ">
              <p style="margin-bottom:0;">Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1487 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1463 ">
              <p style="margin-bottom:0;">StandardPremiumAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1469 ">
              <p style="margin-bottom:0;">PremiumAmount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1475 ">
              <p style="margin-bottom:0;">PremiumAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1481 ">
              <p style="margin-bottom:0;">Premium Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1487 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1463 ">
              <p style="margin-bottom:0;">StandardTaxAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1469 ">
              <p style="margin-bottom:0;">TaxAmount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1475 ">
              <p style="margin-bottom:0;">TaxAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1481 ">
              <p style="margin-bottom:0;">Tax Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1487 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1463 ">
              <p style="margin-bottom:0;">TermFeeAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1469 ">
              <p style="margin-bottom:0;">Term Fee Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1475 ">
              <p style="margin-bottom:0;">ProratedFeeAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1481 ">
              <p style="margin-bottom:0;">Prorated Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1487 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1463 ">
              <p style="margin-bottom:0;">TermPremiumAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1469 ">
              <p style="margin-bottom:0;">Term Premium Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1475 ">
              <p style="margin-bottom:0;">ProratedPremiumAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1481 ">
              <p style="margin-bottom:0;">Prorated Premium Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1487 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1463 ">
              <p style="margin-bottom:0;">TermTaxAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1469 ">
              <p style="margin-bottom:0;">Term Tax Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1475 ">
              <p style="margin-bottom:0;">ProratedTaxAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1481 ">
              <p style="margin-bottom:0;">Prorated Tax Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1487 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1463 ">
              <p style="margin-bottom:0;">TotalStandardAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1469 ">
              <p style="margin-bottom:0;">Total Standard Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1475 ">
              <p style="margin-bottom:0;">TotalAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1481 ">
              <p style="margin-bottom:0;">Total Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1487 ">
              <p style="margin-bottom:0;">Formula (Currency)</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="FSC Extension Package">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e1847">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e1853">
              <p style="margin-bottom:0;">FSC Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e1859">
              <p style="margin-bottom:0;">Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e1865">
              <p style="margin-bottom:0;">Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e1871">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1847 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1853 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1859 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1865 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1871 ">
              <p style="margin-bottom:0;">Long Text Area(131072)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1847 ">
              <p style="margin-bottom:0;">Product2Id__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1853 ">
              <p style="margin-bottom:0;">Product2Id</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1859 ">
              <p style="margin-bottom:0;">Product2Id__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1865 ">
              <p style="margin-bottom:0;">Insured Item Spec</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1871 ">
              <p style="margin-bottom:0;">Lookup(Product)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1847 ">
              <p style="margin-bottom:0;">ProductChildItemId__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1853 ">
              <p style="margin-bottom:0;">ProductChildItemId</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1859 ">
              <p style="margin-bottom:0;">ProductChildItemId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1865 ">
              <p style="margin-bottom:0;">Policy Insured Item Spec</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1871 ">
              <p style="margin-bottom:0;">Lookup(Product Child Item)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1847 ">
              <p style="margin-bottom:0;">RecordTypeName__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1853 ">
              <p style="margin-bottom:0;">RecordTypeName</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1859 ">
              <p style="margin-bottom:0;">RecordTypeName__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1865 ">
              <p style="margin-bottom:0;">Product Record Type Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e1871 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2036">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2042">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2048">
              <p style="margin-bottom:0;">Asset Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2054">
              <p style="margin-bottom:0;">Asset Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2060">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2036 ">
              <p style="margin-bottom:0;">isPolicyholder</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2042 ">
              <p style="margin-bottom:0;">IsPolicyholder</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2048 ">
              <p style="margin-bottom:0;">IsPolicyholder__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2054 ">
              <p style="margin-bottom:0;">Is Policyholder</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2060 ">
              <p style="margin-bottom:0;">Formula (Checkbox)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2036 ">
              <p style="margin-bottom:0;">StandardFeeAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2042 ">
              <p style="margin-bottom:0;">FeeAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2048 ">
              <p style="margin-bottom:0;">FeeAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2054 ">
              <p style="margin-bottom:0;">Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2060 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2036 ">
              <p style="margin-bottom:0;">StandardPremiumAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2042 ">
              <p style="margin-bottom:0;">PremiumAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2048 ">
              <p style="margin-bottom:0;">PremiumAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2054 ">
              <p style="margin-bottom:0;">Premium Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2060 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2036 ">
              <p style="margin-bottom:0;">StandardTaxAmount.</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2042 ">
              <p style="margin-bottom:0;">TaxAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2048 ">
              <p style="margin-bottom:0;">TaxAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2054 ">
              <p style="margin-bottom:0;">Tax Amoun</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2060 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2036 ">
              <p style="margin-bottom:0;">TermFeeAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2042 ">
              <p style="margin-bottom:0;">Term Fee Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2048 ">
              <p style="margin-bottom:0;">ProratedFeeAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2054 ">
              <p style="margin-bottom:0;">Prorated Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2060 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2036 ">
              <p style="margin-bottom:0;">TermPremiumAmount.</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2042 ">
              <p style="margin-bottom:0;">Term Premium Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2048 ">
              <p style="margin-bottom:0;">ProratedPremiumAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2054 ">
              <p style="margin-bottom:0;">Prorated Premium Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2060 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2036 ">
              <p style="margin-bottom:0;">TermTaxAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2042 ">
              <p style="margin-bottom:0;">Term Tax Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2048 ">
              <p style="margin-bottom:0;">ProratedTaxAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2054 ">
              <p style="margin-bottom:0;">Prorated Tax Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2060 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2036 ">
              <p style="margin-bottom:0;">TotalStandardAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2042 ">
              <p style="margin-bottom:0;">Total Standard Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2048 ">
              <p style="margin-bottom:0;">TotalAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2054 ">
              <p style="margin-bottom:0;">Total Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2060 ">
              <p style="margin-bottom:0;">Formula (Currency)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2036 ">
              <p style="margin-bottom:0;">TotalTermAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2042 ">
              <p style="margin-bottom:0;">Total Term Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2048 ">
              <p style="margin-bottom:0;">TotalProratedAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2054 ">
              <p style="margin-bottom:0;">Total Prorated Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2060 ">
              <p style="margin-bottom:0;">Formula (Currency)</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="FSC Extension Package">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2387">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2393">
              <p style="margin-bottom:0;">FSC Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2399">
              <p style="margin-bottom:0;">Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2405">
              <p style="margin-bottom:0;">Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2411">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2387 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2393 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2399 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2405 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2411 ">
              <p style="margin-bottom:0;">Long Text Area(131072)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2387 ">
              <p style="margin-bottom:0;">InsuredPartySpecId__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2393 ">
              <p style="margin-bottom:0;">InsuredPartySpecId</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2399 ">
              <p style="margin-bottom:0;">InsuredPartySpecId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2405 ">
              <p style="margin-bottom:0;">Insured Party Spec Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2411 ">
              <p style="margin-bottom:0;">Lookup(Product)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2387 ">
              <p style="margin-bottom:0;">ProductCode__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2393 ">
              <p style="margin-bottom:0;">ProductCode</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2399 ">&nbsp;</td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2405 ">
              <p style="margin-bottom:0;">Product Code</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2411 ">
              <p style="margin-bottom:0;">Formula (Text)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2387 ">
              <p style="margin-bottom:0;">RecordTypeName__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2393 ">
              <p style="margin-bottom:0;">RecordTypeName</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2399 ">&nbsp;</td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2405 ">
              <p style="margin-bottom:0;">Record Type Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2411 ">
              <p style="margin-bottom:0;">Formula (Text)</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2567">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2573">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2579">
              <p style="margin-bottom:0;">Asset Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2585">
              <p style="margin-bottom:0;">Asset Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2591">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2567 ">
              <p style="margin-bottom:0;">InsurancePolicyId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2573 ">
              <p style="margin-bottom:0;">InsurancePolicyId</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2579 ">
              <p style="margin-bottom:0;">InsurancePolicyId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2585 ">
              <p style="margin-bottom:0;">Insurance Policy Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2591 ">
              <p style="margin-bottom:0;">Formula (Text)</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="FSC Extension Package">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2653">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2659">
              <p style="margin-bottom:0;">FSC Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2665">
              <p style="margin-bottom:0;">Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2671">
              <p style="margin-bottom:0;">Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2677">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2653 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2659 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2665 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2671 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2677 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2742">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2748">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2754">
              <p style="margin-bottom:0;">Asset Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2760">
              <p style="margin-bottom:0;">Asset Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e2766">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2742 ">
              <p style="margin-bottom:0;">Insurance Policy</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2748 ">
              <p style="margin-bottom:0;">InsurancePolicyId</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2754 ">
              <p style="margin-bottom:0;">InsurancePolicyId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2760 ">
              <p style="margin-bottom:0;">Insurance Policy Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2766 ">
              <p style="margin-bottom:0;">Master-Detail(Insurance Policy)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2742 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2748 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2754 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2760 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2766 ">
              <p style="margin-bottom:0;">Text(255)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2742 ">
              <p style="margin-bottom:0;">Total Transaction Amount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2748 ">
              <p style="margin-bottom:0;">TotalTransactionAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2754 ">
              <p style="margin-bottom:0;">TotalAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2760 ">
              <p style="margin-bottom:0;">Total Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2766 ">
              <p style="margin-bottom:0;">Formula (Currency)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2742 ">
              <p style="margin-bottom:0;">Transaction Amount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2748 ">
              <p style="margin-bottom:0;">TransactionAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2754 ">
              <p style="margin-bottom:0;">Amount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2760 ">
              <p style="margin-bottom:0;">Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2766 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2742 ">
              <p style="margin-bottom:0;">Transaction Effective Date</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2748 ">
              <p style="margin-bottom:0;">TransactionEffectiveDate</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2754 ">
              <p style="margin-bottom:0;">TransactionDate__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2760 ">
              <p style="margin-bottom:0;">Transaction Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2766 ">
              <p style="margin-bottom:0;">Date/Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2742 ">
              <p style="margin-bottom:0;">Transaction Fee</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2748 ">
              <p style="margin-bottom:0;">TransactionFeeAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2754 ">
              <p style="margin-bottom:0;">FeeAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2760 ">
              <p style="margin-bottom:0;">Fee Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2766 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2742 ">
              <p style="margin-bottom:0;">Transaction Number</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2748 ">
              <p style="margin-bottom:0;">TransactionNumber</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2754 ">
              <p style="margin-bottom:0;">TransactionNumber__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2760 ">
              <p style="margin-bottom:0;">Transaction Number</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2766 ">
              <p style="margin-bottom:0;">Text(255)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2742 ">
              <p style="margin-bottom:0;">Transaction Posted Date</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2748 ">
              <p style="margin-bottom:0;">TransactionPostedDate</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2754 ">
              <p style="margin-bottom:0;">PostDate__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2760 ">
              <p style="margin-bottom:0;">Post Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2766 ">
              <p style="margin-bottom:0;">Date/Time</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2742 ">
              <p style="margin-bottom:0;">Transaction Tax</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2748 ">
              <p style="margin-bottom:0;">TransactionTaxAmount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2754 ">
              <p style="margin-bottom:0;">TaxAmount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2760 ">
              <p style="margin-bottom:0;">Tax Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2766 ">
              <p style="margin-bottom:0;">Currency(16, 2)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2742 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2748 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2754 ">
              <p style="margin-bottom:0;">Type__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2760 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e2766 ">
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e3129">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e3135">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e3141">
              <p style="margin-bottom:0;">Asset Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e3147">
              <p style="margin-bottom:0;">Asset Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e3153">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3129 ">
              <p style="margin-bottom:0;">SurchargeAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3135 ">
              <p style="margin-bottom:0;">Surcharge Amount</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3141 ">
              <p style="margin-bottom:0;">Amount__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3147 ">
              <p style="margin-bottom:0;">Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3153 ">
              <p style="margin-bottom:0;">Currency</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3129 ">
              <p style="margin-bottom:0;">ApplicableObjectType</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3135 ">
              <p style="margin-bottom:0;">Applicable Object Type</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3141 ">
              <p style="margin-bottom:0;">ApplicableItemType__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3147 ">
              <p style="margin-bottom:0;">Applicable Item Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3153 ">
              <p style="margin-bottom:0;">Picklist(static)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3129 ">
              <p style="margin-bottom:0;">InsurancePolicyId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3135 ">
              <p style="margin-bottom:0;">Insurance Policy</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3141 ">
              <p style="margin-bottom:0;">InsurancePolicyId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3147 ">
              <p style="margin-bottom:0;">Insurance Policy</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3153 ">
              <p style="margin-bottom:0;">MasterDetail</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3129 ">
              <p style="margin-bottom:0;">InsurancePolicyCoverageId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3135 ">
              <p style="margin-bottom:0;">Insurance Policy Coverage</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3141 ">
              <p style="margin-bottom:0;">InsurancePolicyCoverageId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3147 ">
              <p style="margin-bottom:0;">Insurance Policy Coverage</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3153 ">
              <p style="margin-bottom:0;">Lookup</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3129 ">
              <p style="margin-bottom:0;">InsurancePolicyParticipantId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3135 ">
              <p style="margin-bottom:0;">Insurance Policy Participant</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3141 ">
              <p style="margin-bottom:0;">InsurancePolicyParticipantId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3147 ">
              <p style="margin-bottom:0;">Insurance Policy Participant</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3153 ">
              <p style="margin-bottom:0;">Lookup</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3129 ">
              <p style="margin-bottom:0;">InsurancePolicyTransactionId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3135 ">
              <p style="margin-bottom:0;">Insurance Policy Transaction</p>
            </td>

            <td data-label="Asset Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3141 ">
              <p style="margin-bottom:0;">InsurancePolicyTransactionId__c</p>
            </td>

            <td data-label="Asset Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3147 ">
              <p style="margin-bottom:0;">Insurance Policy Transaction</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3153 ">
              <p style="margin-bottom:0;">Lookup</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="FSC Extension Package">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e3381">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e3387">
              <p style="margin-bottom:0;">FSC Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e3393">
              <p style="margin-bottom:0;">Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e3399">
              <p style="margin-bottom:0;">Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354487e3405">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3381 ">
              <p style="margin-bottom:0;">AdjustmentType__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3387 ">&nbsp;</td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3393 ">
              <p style="margin-bottom:0;">AdjustmentType__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3399 ">
              <p style="margin-bottom:0;">Adjustment Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3405 ">
              <p style="margin-bottom:0;">Text(255)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3381 ">
              <p style="margin-bottom:0;">PriceListEntryId__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3387 ">&nbsp;</td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3393 ">
              <p style="margin-bottom:0;">PriceListEntryId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3399 ">
              <p style="margin-bottom:0;">Tax/Fee Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3405 ">
              <p style="margin-bottom:0;">Lookup(Product Tax and Fee)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3381 ">
              <p style="margin-bottom:0;">PriceListEntryName__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3387 ">&nbsp;</td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3393 ">
              <p style="margin-bottom:0;">PriceListEntryName__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3399 ">
              <p style="margin-bottom:0;">Tax/Fee Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3405 ">
              <p style="margin-bottom:0;">Formula (Text)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3381 ">
              <p style="margin-bottom:0;">IsRefundable_c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3387 ">&nbsp;</td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3393 ">
              <p style="margin-bottom:0;">IsTaxAndFeeRefundable__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3399 ">
              <p style="margin-bottom:0;">Refundable</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d354487e3405 ">
              <p style="margin-bottom:0;">Checkbox</p>
            </td>

          </tr>
        </tbody>
      </table>