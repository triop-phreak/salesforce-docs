---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2865d800d18ce569a4f37f70cf3c9064afa043531e237c7b6d5075983b377e22
title: Vlocity InsuranceClaim__c to FSC Claim Harmonized Object Model Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_vlocity_insuranceclaimc_to_fsc_claim_harmonizedobject_model_mapping_600958.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_insuranceclaimc_to_fsc_claim_harmonizedobject_model_mapping_600958.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25b0553f84a9ea377599ed83e693603d0fe69ed426c59a363d67c65c36e08967
description: Learn how fields in the Vlocity managed package object model correspond to fields in the Salesforce object model. Use these field mappings when you create scripts that move claims data from one model to the other.
products:
  - Insurance
release: "264"
---
# Vlocity InsuranceClaim\_\_c to FSC Claim Harmonized Object Model Mapping

Learn how fields in the Vlocity managed package object model correspond to fields in the Salesforce object model. Use these field mappings when you create scripts that move claims data from one model to the other.

## Harmonized Objects

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e39">
              <p style="margin-bottom:0;">FSC Standard Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e45">
              <p style="margin-bottom:0;"> Vlocity CustomObject</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e39 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td data-label="Vlocity CustomObject" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e45 ">
              <p style="margin-bottom:0;">InsuranceClaim__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e39 ">
              <p style="margin-bottom:0;">ClaimParticipant</p>
            </td>

            <td data-label="Vlocity CustomObject" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e45 ">
              <p style="margin-bottom:0;">ClaimPartyRelationship__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e39 ">
              <p style="margin-bottom:0;">ClaimItem</p>
            </td>

            <td data-label="Vlocity CustomObject" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e45 ">
              <p style="margin-bottom:0;">InsuranceClaimInvolvedInjury__c and InsuranceClaimInvolvedProperty__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e39 ">
              <p style="margin-bottom:0;">ClaimCoverage</p>
            </td>

            <td data-label="Vlocity CustomObject" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e45 ">
              <p style="margin-bottom:0;">ClaimCoverage__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e39 ">
              <p style="margin-bottom:0;">ClaimCoveragePaymentDetail</p>
            </td>

            <td data-label="Vlocity CustomObject" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e45 ">
              <p style="margin-bottom:0;">ClaimLineItem__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e39 ">
              <p style="margin-bottom:0;">ClaimCoveragePaymentAdjustment</p>
            </td>

            <td data-label="Vlocity CustomObject" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e45 ">
              <p style="margin-bottom:0;">ClaimLineItem__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e39 ">
              <p style="margin-bottom:0;">ClaimPaymentSummary</p>
            </td>

            <td data-label="Vlocity CustomObject" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e45 ">
              <p style="margin-bottom:0;">ClaimPayment__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e39 ">
              <p style="margin-bottom:0;">ClaimCoverageReserveDetail</p>
            </td>

            <td data-label="Vlocity CustomObject" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e45 ">
              <p style="margin-bottom:0;">ClaimLineItem__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e39 ">
              <p style="margin-bottom:0;">ClaimCoverageReserveAdjustment</p>
            </td>

            <td data-label="Vlocity CustomObject" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e45 ">
              <p style="margin-bottom:0;">InsClaimReserveTransaction__c</p>
            </td>

          </tr>
        </tbody>
      </table>

## Claim Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e213">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e219">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e225">
              <p style="margin-bottom:0;"> Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e231">
              <p style="margin-bottom:0;"> Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e237">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e213 ">
              <p style="margin-bottom:0;">AccountID</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e219 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e225 ">
              <p style="margin-bottom:0;">PrimaryOwnerPartyId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e231 ">
              <p style="margin-bottom:0;">Claim Owner</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e237 ">
              <p style="margin-bottom:0;">Lookup(Account)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e213 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e219 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e225 ">
              <p style="margin-bottom:0;">ClaimStatus__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e231 ">
              <p style="margin-bottom:0;">Claim Status</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e237 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e213 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e219 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e225 ">
              <p style="margin-bottom:0;">Description__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e231 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e237 ">
              <p style="margin-bottom:0;">TextArea</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e213 ">
              <p style="margin-bottom:0;">ClaimReasonType</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e219 ">
              <p style="margin-bottom:0;">Claim Reason Type</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e225 ">
              <p style="margin-bottom:0;">LossCause__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e231 ">
              <p style="margin-bottom:0;">Loss Cause</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e237 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e213 ">
              <p style="margin-bottom:0;">LossDate</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e219 ">
              <p style="margin-bottom:0;">Loss Date</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e225 ">
              <p style="margin-bottom:0;">LossDate__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e231 ">
              <p style="margin-bottom:0;">Loss Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e237 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e213 ">
              <p style="margin-bottom:0;">ClaimType</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e219 ">
              <p style="margin-bottom:0;">Claim Type</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e225 ">
              <p style="margin-bottom:0;">LossType__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e231 ">
              <p style="margin-bottom:0;">Loss Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e237 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e213 ">
              <p style="margin-bottom:0;">PolicyNumberId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e219 ">
              <p style="margin-bottom:0;">Policy Number</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e225 ">
              <p style="margin-bottom:0;">PrimaryPolicyAssetId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e231 ">
              <p style="margin-bottom:0;">Primary Policy</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e237 ">
              <p style="margin-bottom:0;">Lookup(InsurancePolicy)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e213 ">
              <p style="margin-bottom:0;">InitiationDate</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e219 ">
              <p style="margin-bottom:0;">Initiation Date</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e225 ">
              <p style="margin-bottom:0;">ReportedDate__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e231 ">
              <p style="margin-bottom:0;">Reported Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e237 ">
              <p style="margin-bottom:0;">Date</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e531">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e537">
              <p style="margin-bottom:0;">FSC Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e543">
              <p style="margin-bottom:0;">Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e549">
              <p style="margin-bottom:0;">Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e555">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e531 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e537 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e543 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e549 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e555 ">
              <p style="margin-bottom:0;">Long Text Area(131072)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e531 ">
              <p style="margin-bottom:0;">SpecProduct2Id__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e537 ">

            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e543 ">
              <p style="margin-bottom:0;">SpecProduct2Id__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e549 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e555 ">

            </td>

          </tr>
        </tbody>
      </table>

## ClaimParticipant Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e647">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e653">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e659">
              <p style="margin-bottom:0;"> Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e665">
              <p style="margin-bottom:0;"> Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e671">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e647 ">
              <p style="margin-bottom:0;">ClaimId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e653 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e659 ">
              <p style="margin-bottom:0;">ClaimId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e665 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e671 ">
              <p style="margin-bottom:0;">MasterDetail</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e647 ">
              <p style="margin-bottom:0;">IsInjured</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e653 ">
              <p style="margin-bottom:0;">Injured</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e659 ">
              <p style="margin-bottom:0;">HasInjuries__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e665 ">
              <p style="margin-bottom:0;">Injuries</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e671 ">
              <p style="margin-bottom:0;">Checkbox</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e647 ">
              <p style="margin-bottom:0;">ParticipantContactId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e653 ">
              <p style="margin-bottom:0;">Participant Contact</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e659 ">
              <p style="margin-bottom:0;">PartyId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e665 ">
              <p style="margin-bottom:0;">Party</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e671 ">
              <p style="margin-bottom:0;">Lookup</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e647 ">
              <p style="margin-bottom:0;">ParticipantAccountId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e653 ">
              <p style="margin-bottom:0;">Participant Account</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e659 ">

            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e665 ">

            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e671 ">
              <p style="margin-bottom:0;">Lookup</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e647 ">
              <p style="margin-bottom:0;">Roles</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e653 ">
              <p style="margin-bottom:0;">Roles</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e659 ">
              <p style="margin-bottom:0;">PartyRelationshipType__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e665 ">
              <p style="margin-bottom:0;">Relationship Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e671 ">
              <p style="margin-bottom:0;">Multi Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e647 ">
              <p style="margin-bottom:0;">InsurancePolicyParticipantId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e653 ">
              <p style="margin-bottom:0;">Insurance Policy Participant</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e659 ">

            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e665 ">

            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e671 ">
              <p style="margin-bottom:0;">Lookup</p>
            </td>

          </tr>
        </tbody>
      </table>

## ClaimItem Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e890">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e896">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e902">
              <p style="margin-bottom:0;"> Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e908">
              <p style="margin-bottom:0;"> Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e914">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e890 ">
              <p style="margin-bottom:0;">ClaimId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e896 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e902 ">
              <p style="margin-bottom:0;">ClaimId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e908 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e914 ">
              <p style="margin-bottom:0;">MasterDetail</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e890 ">
              <p style="margin-bottom:0;">ClaimParticipantId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e896 ">
              <p style="margin-bottom:0;">Claim Participant</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e902 ">
              <p style="margin-bottom:0;">ClaimantId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e908 ">
              <p style="margin-bottom:0;">Claimant Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e914 ">
              <p style="margin-bottom:0;">Lookup</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e890 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e896 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e902 ">
              <p style="margin-bottom:0;">Description__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e908 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e914 ">
              <p style="margin-bottom:0;">TextArea</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e890 ">
              <p style="margin-bottom:0;">CurrentAddress</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e896 ">
              <p style="margin-bottom:0;">Current Address</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e902 ">
              <p style="margin-bottom:0;">CurrentLocation__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e908 ">
              <p style="margin-bottom:0;">Current Location</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e914 ">
              <p style="margin-bottom:0;">Address</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e890 ">
              <p style="margin-bottom:0;">InsurancePolicyAssetId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e896 ">
              <p style="margin-bottom:0;">Insurance Policy Asset</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e902 ">
              <p style="margin-bottom:0;">AssetInsuredItemId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e908 ">
              <p style="margin-bottom:0;">Insured Item</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e914 ">
              <p style="margin-bottom:0;">Lookup</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e890 ">
              <p style="margin-bottom:0;">Category</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e896 ">
              <p style="margin-bottom:0;">Category</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e902 ">

            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e908 ">

            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e914 ">
              <p style="margin-bottom:0;">Picklist</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e1136">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e1142">
              <p style="margin-bottom:0;">FSC Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e1148">
              <p style="margin-bottom:0;">Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e1154">
              <p style="margin-bottom:0;">Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e1160">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1136 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1142 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1148 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1154 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1160 ">
              <p style="margin-bottom:0;">Long Text Area(131072)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1136 ">
              <p style="margin-bottom:0;">SpecProduct2Id__c</p>
            </td>

            <td data-label="FSC Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1142 ">

            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1148 ">
              <p style="margin-bottom:0;">SpecProduct2Id__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1154 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1160 ">

            </td>

          </tr>
        </tbody>
      </table>

## ClaimCoverage Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e1252">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e1258">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e1264">
              <p style="margin-bottom:0;"> Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e1270">
              <p style="margin-bottom:0;"> Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e1276">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1252 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1258 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1264 ">
              <p style="margin-bottom:0;">ClaimId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1270 ">
              <p style="margin-bottom:0;">Claim Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1276 ">
              <p style="margin-bottom:0;">MasterDetail (Claim)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1252 ">
              <p style="margin-bottom:0;">ClaimParticipant</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1258 ">
              <p style="margin-bottom:0;">Claim Participant</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1264 ">
              <p style="margin-bottom:0;">ClaimantId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1270 ">
              <p style="margin-bottom:0;">Claimant Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1276 ">
              <p style="margin-bottom:0;">Lookup (ClaimParticipant)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1252 ">
              <p style="margin-bottom:0;">InsurancePolicyAsset</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1258 ">
              <p style="margin-bottom:0;">Insurance Policy Asset</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1264 ">
              <p style="margin-bottom:0;">AssetInsuredItemId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1270 ">
              <p style="margin-bottom:0;">Insured Item</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1276 ">
              <p style="margin-bottom:0;">Lookup (InsurancePolicyAsset)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1252 ">
              <p style="margin-bottom:0;">ClaimItem</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1258 ">
              <p style="margin-bottom:0;">Claim Item</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1264 ">
              <p style="margin-bottom:0;">InvolvedItemId__c, InvolvedInjuryId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1270 ">
              <p style="margin-bottom:0;">Involved Property Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1276 ">
              <p style="margin-bottom:0;">Lookup (ClaimItem)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1252 ">
              <p style="margin-bottom:0;">InsurancePolicyCoverage</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1258 ">
              <p style="margin-bottom:0;">Insurance Policy Coverage</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1264 ">
              <p style="margin-bottom:0;">AssetCoverageId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1270 ">
              <p style="margin-bottom:0;">Policy Coverage Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1276 ">
              <p style="margin-bottom:0;">Lookup (InsurancePolicyCoverage)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1252 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1258 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1264 ">
              <p style="margin-bottom:0;">Description__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1270 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1276 ">
              <p style="margin-bottom:0;">TextArea</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1252 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1258 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1264 ">
              <p style="margin-bottom:0;">ClaimantName__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1270 ">
              <p style="margin-bottom:0;">Claimant Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1276 ">
              <p style="margin-bottom:0;">Name (Text)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1252 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1258 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1264 ">
              <p style="margin-bottom:0;">CoverageStatus__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1270 ">
              <p style="margin-bottom:0;">Coverage Status</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1276 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1252 ">
              <p style="margin-bottom:0;">InternalReserveMode</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1258 ">
              <p style="margin-bottom:0;">Reserve Mode</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1264 ">
              <p style="margin-bottom:0;">ReserveProcessingMode__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1270 ">
              <p style="margin-bottom:0;">Reserve Processing Mode</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1276 ">
              <p style="margin-bottom:0;">Picklist (static)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1252 ">
              <p style="margin-bottom:0;">LossReserveAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1258 ">
              <p style="margin-bottom:0;">Loss Reserve</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1264 ">
              <p style="margin-bottom:0;">ReserveAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1270 ">
              <p style="margin-bottom:0;">Reserve Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1276 ">
              <p style="margin-bottom:0;">Currency</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1252 ">
              <p style="margin-bottom:0;">ExpenseReserveAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1258 ">
              <p style="margin-bottom:0;">Expense Reserve</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1264 ">
              <p style="margin-bottom:0;">ExpenseReserveAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1270 ">
              <p style="margin-bottom:0;">Expense Reserve Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1276 ">
              <p style="margin-bottom:0;">Currency</p>
            </td>

          </tr>
        </tbody>
      </table>

## ClaimCoveragePaymentDetail Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e1673">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e1679">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e1685">
              <p style="margin-bottom:0;"> Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e1691">
              <p style="margin-bottom:0;"> Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e1697">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1673 ">
              <p style="margin-bottom:0;">ClaimCoverageId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1679 ">
              <p style="margin-bottom:0;">Claim Coverage</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1685 ">
              <p style="margin-bottom:0;">ClaimCoverageId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1691 ">
              <p style="margin-bottom:0;">Claim Coverage Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1697 ">
              <p style="margin-bottom:0;">Master/Detail (Claim Coverage)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1673 ">
              <p style="margin-bottom:0;">CoverageReserveDetailId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1679 ">
              <p style="margin-bottom:0;">Claim Coverage Reserve Detail</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1685 ">

            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1691 ">

            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1697 ">
              <p style="margin-bottom:0;">Lookup (ClaimCoverageReserveDetail)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1673 ">
              <p style="margin-bottom:0;">ClaimParticipantRecipient</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1679 ">
              <p style="margin-bottom:0;">Claim Participant Recipient</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1685 ">
              <p style="margin-bottom:0;">vlocity_ins__PayeeAccountId__c, vlocity_ins__PayeeContactId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1691 ">
              <p style="margin-bottom:0;">Payee</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1697 ">
              <p style="margin-bottom:0;">Lookup (Claim Participant)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1673 ">
              <p style="margin-bottom:0;">ClaimPayment</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1679 ">
              <p style="margin-bottom:0;">Claim Payment</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1685 ">

            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1691 ">

            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1697 ">
              <p style="margin-bottom:0;">Lookup (Claim Payment)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1673 ">
              <p style="margin-bottom:0;">ClaimedAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1679 ">
              <p style="margin-bottom:0;">Claimed Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1685 ">
              <p style="margin-bottom:0;">ClaimAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1691 ">
              <p style="margin-bottom:0;">Claim Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1697 ">
              <p style="margin-bottom:0;">Currency</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1673 ">
              <p style="margin-bottom:0;">AdjustedAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1679 ">
              <p style="margin-bottom:0;">Adjusted Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1685 ">
              <p style="margin-bottom:0;">AdjustedAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1691 ">
              <p style="margin-bottom:0;">Adjusted Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1697 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1673 ">
              <p style="margin-bottom:0;">BenefitName</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1679 ">
              <p style="margin-bottom:0;">Benefit Name</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1685 ">
              <p style="margin-bottom:0;">BenefitType__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1691 ">
              <p style="margin-bottom:0;">Benefit Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1697 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1673 ">
              <p style="margin-bottom:0;">UnitOfMeasurement</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1679 ">
              <p style="margin-bottom:0;">UnitOfMeasurement</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1685 ">
              <p style="margin-bottom:0;">&nbsp;</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1691 ">
              <p style="margin-bottom:0;">&nbsp;</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1697 ">
              <p style="margin-bottom:0;">Dynamic Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1673 ">
              <p style="margin-bottom:0;">UnitCount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1679 ">
              <p style="margin-bottom:0;">Unit Count</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1685 ">
              <p style="margin-bottom:0;">Quantity__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1691 ">
              <p style="margin-bottom:0;">Quantity</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1697 ">
              <p style="margin-bottom:0;">Number</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1673 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1679 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1685 ">
              <p style="margin-bottom:0;">Description__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1691 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1697 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1673 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1679 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1685 ">
              <p style="margin-bottom:0;">Status__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1691 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1697 ">
              <p style="margin-bottom:0;">Dynamic Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1673 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1679 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1685 ">
              <p style="margin-bottom:0;">Type__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1691 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1697 ">
              <p style="margin-bottom:0;">Static Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1673 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1679 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1685 ">

            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1691 ">

            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e1697 ">
              <p style="margin-bottom:0;">Name (Text)</p>
            </td>

          </tr>
        </tbody>
      </table>

## ClaimPaymentDetailAdjustment Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2142">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2148">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2154">
              <p style="margin-bottom:0;"> Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2160">
              <p style="margin-bottom:0;"> Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2166">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2142 ">
              <p style="margin-bottom:0;">ClaimCoveragePayment</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2148 ">
              <p style="margin-bottom:0;">Claim Coverage Payment Detail Id</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2154 ">
              <p style="margin-bottom:0;">ParentItemId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2160 ">
              <p style="margin-bottom:0;">Claim Line ItemID</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2166 ">
              <p style="margin-bottom:0;">Master/Detail (ClaimCoveragePaymentDetail)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2142 ">
              <p style="margin-bottom:0;">AdjustmentAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2148 ">
              <p style="margin-bottom:0;">Adjustment Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2154 ">
              <p style="margin-bottom:0;">AdjustedAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2160 ">
              <p style="margin-bottom:0;">Adjustment Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2166 ">
              <p style="margin-bottom:0;">Currency</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2142 ">
              <p style="margin-bottom:0;">AdjustmentReason</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2148 ">
              <p style="margin-bottom:0;">Adjustment Reason</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2154 ">
              <p style="margin-bottom:0;">AdjustedReason__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2160 ">
              <p style="margin-bottom:0;">Adjustment Reason</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2166 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2142 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2148 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2154 ">
              <p style="margin-bottom:0;">&nbsp;</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2160 ">
              <p style="margin-bottom:0;">&nbsp;</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2166 ">
              <p style="margin-bottom:0;">Name (Text)</p>
            </td>

          </tr>
        </tbody>
      </table>

## ClaimPaymentSummary Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2330">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2336">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2342">
              <p style="margin-bottom:0;"> Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2348">
              <p style="margin-bottom:0;"> Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2354">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2330 ">
              <p style="margin-bottom:0;">PaymentAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2336 ">
              <p style="margin-bottom:0;">Payment Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2342 ">
              <p style="margin-bottom:0;">Amount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2348 ">
              <p style="margin-bottom:0;">Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2354 ">
              <p style="margin-bottom:0;">Currency</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2330 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2336 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2342 ">
              <p style="margin-bottom:0;">InsuranceClaimId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2348 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2354 ">
              <p style="margin-bottom:0;">Master/Detail (Claim)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2330 ">
              <p style="margin-bottom:0;"> PaymentStatus</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2336 ">
              <p style="margin-bottom:0;">Payment Status</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2342 ">
              <p style="margin-bottom:0;">Status__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2348 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2354 ">
              <p style="margin-bottom:0;">Dynamic Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2330 ">
              <p style="margin-bottom:0;">PaymentIdentifier</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2336 ">
              <p style="margin-bottom:0;">Payment Identifier</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2342 ">
              <p style="margin-bottom:0;">&nbsp;</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2348 ">
              <p style="margin-bottom:0;">&nbsp;</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2354 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2330 ">
              <p style="margin-bottom:0;">PaymentDate</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2336 ">
              <p style="margin-bottom:0;">Payment Date</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2342 ">
              <p style="margin-bottom:0;">PaymentDate__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2348 ">
              <p style="margin-bottom:0;">Payment Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2354 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2330 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2336 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2342 ">
              <p style="margin-bottom:0;">&nbsp;</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2348 ">
              <p style="margin-bottom:0;">&nbsp;</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2354 ">
              <p style="margin-bottom:0;">Name (Text)</p>
            </td>

          </tr>
        </tbody>
      </table>

## ClaimCoverageReserveDetail Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2585">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2591">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2597">
              <p style="margin-bottom:0;"> Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2603">
              <p style="margin-bottom:0;"> Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2609">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2585 ">
              <p style="margin-bottom:0;">ClaimCoverageId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2591 ">
              <p style="margin-bottom:0;">Claim Coverage</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2597 ">
              <p style="margin-bottom:0;">ClaimCoverageId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2603 ">
              <p style="margin-bottom:0;">Claim Coverage Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2609 ">
              <p style="margin-bottom:0;">MasterDetail</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2585 ">
              <p style="margin-bottom:0;">BenefitName</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2591 ">
              <p style="margin-bottom:0;">Benefit Name</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2597 ">
              <p style="margin-bottom:0;">BenefitType</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2603 ">
              <p style="margin-bottom:0;">Benefit Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2609 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2585 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2591 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2597 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2603 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2609 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2585 ">
              <p style="margin-bottom:0;">ReserveAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2591 ">
              <p style="margin-bottom:0;">Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2597 ">
              <p style="margin-bottom:0;">ReserveAmount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2603 ">
              <p style="margin-bottom:0;">Reserve Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2609 ">
              <p style="margin-bottom:0;">Currency</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2585 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2591 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2597 ">
              <p style="margin-bottom:0;">Status__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2603 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2609 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2585 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2591 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2597 ">
              <p style="margin-bottom:0;">Type__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2603 ">&nbsp;</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2609 ">
              <p style="margin-bottom:0;">Picklist</p>
            </td>

          </tr>
        </tbody>
      </table>

## ClaimCoverageReserveAdjustment Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2836">
              <p style="margin-bottom:0;">FSC Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2842">
              <p style="margin-bottom:0;">FSC Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2848">
              <p style="margin-bottom:0;"> Vlocity Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2854">
              <p style="margin-bottom:0;"> Vlocity Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102508e2860">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2836 ">
              <p style="margin-bottom:0;">ClaimCoverageId</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2842 ">
              <p style="margin-bottom:0;">Claim Coverage</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2848 ">
              <p style="margin-bottom:0;">ClaimCoverageId__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2854 ">
              <p style="margin-bottom:0;">Claim Coverage Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2860 ">
              <p style="margin-bottom:0;">MasterDetail</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2836 ">
              <p style="margin-bottom:0;">ClaimCoverageReserveDetail</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2842 ">
              <p style="margin-bottom:0;">Claim Coverage Reserve Detail</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2848 ">

            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2854 ">

            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2860 ">
              <p style="margin-bottom:0;">Lookup (ClaimCoverageReserveDetail)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2836 ">
              <p style="margin-bottom:0;">AdjustmentAmount</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2842 ">
              <p style="margin-bottom:0;">Adjustment Amount</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2848 ">
              <p style="margin-bottom:0;">Amount__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2854 ">
              <p style="margin-bottom:0;">Adjusted Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2860 ">
              <p style="margin-bottom:0;">Currency</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="FSC Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2836 ">
              <p style="margin-bottom:0;">AdjustmentReason</p>
            </td>

            <td data-label="FSC Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2842 ">
              <p style="margin-bottom:0;">Adjustment Reason</p>
            </td>

            <td data-label="Vlocity Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2848 ">
              <p style="margin-bottom:0;">Name/Type__c</p>
            </td>

            <td data-label="Vlocity Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2854 ">
              <p style="margin-bottom:0;">Adjustment Reason</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d102508e2860 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
        </tbody>
      </table>