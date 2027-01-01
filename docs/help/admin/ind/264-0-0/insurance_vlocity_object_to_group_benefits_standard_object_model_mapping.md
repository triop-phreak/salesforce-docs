---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6aef8e9e822c521c930461278947114438fef8db0611fce161dfe1a447ce0fa3
title: Vlocity Object to Group Benefits Standard Object Model Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_vlocity_object_to_group_benefits_standard_object_model_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_object_to_group_benefits_standard_object_model_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e73f72aefbb8e0b9c5295cd1f2280ac7bd9d13f6284e5bfab59846e561c41534
description: Learn how fields in the Vlocity Group Benefits object model correspond to fields in the Salesforce object model. Use these field mappings when you create scripts that move Group Benefits data from one model to the other.
products:
  - Insurance
release: "264"
---
# Vlocity Object to Group Benefits Standard Object Model Mapping

Learn how fields in the Vlocity Group Benefits object model correspond to fields in the Salesforce object model. Use these field mappings when you create scripts that move Group Benefits data from one model to the other.

## Harmonized Objects

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e39">
              <p style="margin-bottom:0;">Group Benefits Standard Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e45">
              <p style="margin-bottom:0;">Vlocity Object</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Group Benefits Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e39 ">
              <p style="margin-bottom:0;">GroupCensus</p>
            </td>

            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e45 ">
              <p style="margin-bottom:0;">GroupCensus__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e39 ">
              <p style="margin-bottom:0;">GroupCensusMember</p>
            </td>

            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e45 ">
              <p style="margin-bottom:0;">GroupCensusMember__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e39 ">
              <p style="margin-bottom:0;">GroupClass</p>
            </td>

            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e45 ">
              <p style="margin-bottom:0;">GroupClass__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e39 ">
              <p style="margin-bottom:0;">GroupClassContribution</p>
            </td>

            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e45 ">
              <p style="margin-bottom:0;">GroupClassContribution__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e39 ">
              <p>InsuranceContract</p>
              <p style="margin-bottom:0;">This object is an extension of the existing Contract object, which is introduced to have insurance-specific fields. </p>
            </td>

            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e45 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e39 ">
              <p style="margin-bottom:0;">ContractGroupPlan</p>
            </td>

            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e45 ">
              <p style="margin-bottom:0;">ContractLineItem__c (Plan)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e39 ">
              <p style="margin-bottom:0;">GroupCensusMemberPlan</p>
            </td>

            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e45 ">
              <p style="margin-bottom:0;">GroupCensusMemberPlan__c</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e39 ">
              <p style="margin-bottom:0;">QuoteLineItemGroupClass</p>
            </td>

            <td data-label="Vlocity Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e45 ">
              <p style="margin-bottom:0;">QuoteLineItemGroupClass__c</p>
            </td>

          </tr>
        </tbody>
      </table>

## GroupCensus Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e201">
              <p style="margin-bottom:0;">Group Benefits Standard Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e207">
              <p style="margin-bottom:0;">Group Benefits Standard Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e213">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e219">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e225">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">ExternalIdentifier</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">External Identifier</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Text(ExternalId)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">SourceSystemType</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Source System Type</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">CensusSource__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">Source</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Static Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">CensusStatus__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Static Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">CensusType__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Static Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">MemberOptOutCount</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Member Opt Out Count</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">CountOfDeclined__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">No. Declined</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">MbrWithoutDependentCount</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Member Without Dependent Count</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">CountOfEmployeeOnly__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">No. Employee Only</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">MemberWithOneChildCount</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Member With One Child Count</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">CountOfEmployeePlusChild__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">No. Employee + Child</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">MbrWithMoreThan1ChldCount</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Member With More Than One Child Count</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">CountOfEmployeePlusChildren__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">No. Employee + Children</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">MbrWithMoreThan2ChldCount</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Member With More Than Two Children Count</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">MemberWithDependentCount</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Member With Dependent Count</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">CountOfEmployeePlusFamily__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">No. Employee + Family</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">MemberWithSpouseCount</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Member With Spouse Count</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">CountOfEmployeePlusSpouse__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">No. Employee + Spouse</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">TotalMemberPlusDependent</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Total Members Plus Dependents</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">CountOfEmployeesPlusDependents__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">Total Employees + Dependents</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">TotalDependents</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Total Dependents</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">NumberOfDependents__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">Dependents</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">TotalMembers</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Total Members</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">NumberOfMembers__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">Members</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">FullTimeMemberCount</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Full Time Member Count</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">CountOfFullTime__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">No. Full Time</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">PartTimeMemberCount</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Part Time Member Count</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">CountOfPartTime__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">No. Part Time</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">EffectiveEndDate</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Effective End Date</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">EffectiveEndDate__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">End Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">EffectiveStartDate</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Effective Start Date</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">EffectiveStartDate__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">Effective Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">GroupId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">Group</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">SourceSystemName</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Source System Name</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">UsageType</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">UsageType</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Static Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e201 ">
              <p style="margin-bottom:0;">Lead</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e207 ">
              <p style="margin-bottom:0;">Lead</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e213 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e219 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e225 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Group Benefits Extension Package (Extension of GroupCensus object since few fields of Product are still in Package)">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e1016">
              <p style="margin-bottom:0;">Group Benefits Standard Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e1022">
              <p style="margin-bottom:0;">Group Benefits Standard Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e1028">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e1034">
              <p style="margin-bottom:0;">Vlocity Group Benefit Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e1040">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1016 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1022 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1028 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1034 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1040 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1016 ">
              <p style="margin-bottom:0;">SpecProduct2Id__c</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1022 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1028 ">
              <p style="margin-bottom:0;">SpecProduct2Id__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1034 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1040 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
        </tbody>
      </table>

## GroupCensusMember Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e1138">
              <p style="margin-bottom:0;">Group Benefits Standard Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e1144">
              <p style="margin-bottom:0;">Group Benefits Standard Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e1150">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e1156">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e1162">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">Birthdate</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Birthdate</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">Birthdate__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Birthdate</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">GroupCensus</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Group Census</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">CensusId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Census</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Parent/Child</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">Address</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Address</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Address</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">ContactId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Contact</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">Email</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Email</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">Email__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Email</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Email</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">FullTimeEquivalent</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Full Time Equivalent</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">FTE__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">FTE</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">FirstName</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">First Name</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">FirstName__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">First Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">LastName</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Last Name</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">LastName__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Last Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">Gender</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Gender</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">Gender__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Gender</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Dynamic Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">GroupClass</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Group Class</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">-GroupClassId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Group Class</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">JoinDate</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Join Date</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">HireDate__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Hire Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">IsOptOutAllPlans</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Is Opt-out All Plans</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">IsOptOut__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Opt-out</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Boolean</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">IsPortalUser</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Is Portal User</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">IsPortalUser__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Is Portal User</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Boolean</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">SourceSystemIdentifier</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Source System Identifier</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">MemberIdentifier__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Member Identifier</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">MemberType</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Member Type</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">MemberType__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Dynamic Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">DependentCount</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Dependent Count</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">NumberOfDependents__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">No. Dependents</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">AnnualEligibleSalary</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Annual Eligible Salary</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Currency</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">PrimaryMemberSource</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Primary Member Source</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">PrimaryMemberIdentifier__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Primary Member Identifier</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">PrimaryGroupCensusMember</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Primary Group Census Member</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">RelatedCensusMemberId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Primary Census Member</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">OptOutPlanTypes</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Opt-out Plan Types</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">Opt-out Types</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">OptOutPlanTypes</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Dynamic Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">RelationshipToPrimaryMember</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Relationship to Primary Member</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Dynamic Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">PrimaryMemberCategory</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Primary Member Category</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Dynamic Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">PhoneNumber</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Phone Number</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Phone</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">SmokerStatus</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Smoker Status</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Dynamic Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Static Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1138 ">
              <p style="margin-bottom:0;">MemberKey</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1144 ">
              <p style="margin-bottom:0;">Member Key</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1150 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1156 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e1162 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Group Benefits Extension Package">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2086">
              <p style="margin-bottom:0;">Group Benefits Standard Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2092">
              <p style="margin-bottom:0;">Group Benefits Standard Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2098">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2104">
              <p style="margin-bottom:0;">Vlocity Group Benefit Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2110">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2086 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2092 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2098 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2104 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2110 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2086 ">
              <p style="margin-bottom:0;">SpecProduct2Id__c</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2092 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2098 ">
              <p style="margin-bottom:0;">SpecProduct2Id__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2104 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2110 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
        </tbody>
      </table>

## GroupClass Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2208">
              <p style="margin-bottom:0;">Group Benefits Standard Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2214">
              <p style="margin-bottom:0;">Group Benefits Standard Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2220">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2226">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2232">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2208 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2214 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2220 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2226 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2232 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2208 ">
              <p style="margin-bottom:0;">Code</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2214 ">
              <p style="margin-bottom:0;">Code</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2220 ">
              <p style="margin-bottom:0;">ClassCode__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2226 ">
              <p style="margin-bottom:0;">Class Code</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2232 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2208 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2214 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2220 ">
              <p style="margin-bottom:0;">Description__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2226 ">
              <p style="margin-bottom:0;">Description</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2232 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2208 ">
              <p style="margin-bottom:0;">EffectiveEndDate</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2214 ">
              <p style="margin-bottom:0;">Effective End Date</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2220 ">
              <p style="margin-bottom:0;">EffectiveEndDate__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2226 ">
              <p style="margin-bottom:0;">Effective End Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2232 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2208 ">
              <p style="margin-bottom:0;">EffectiveStartDate</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2214 ">
              <p style="margin-bottom:0;">Effective Start Date</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2220 ">
              <p style="margin-bottom:0;">EffectiveStartDate__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2226 ">
              <p style="margin-bottom:0;">Effective Start Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2232 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2208 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2214 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2220 ">
              <p style="margin-bottom:0;">GroupId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2226 ">
              <p style="margin-bottom:0;">Group</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2232 ">
              <p style="margin-bottom:0;">Parent/Child</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2208 ">
              <p style="margin-bottom:0;">ParentGroupClass</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2214 ">
              <p style="margin-bottom:0;">Parent Group Class</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2220 ">
              <p style="margin-bottom:0;">ParentGroupClassId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2226 ">
              <p style="margin-bottom:0;">Parent Group Class</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2232 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2208 ">
              <p style="margin-bottom:0;">Category</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2214 ">
              <p style="margin-bottom:0;">Category</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2220 ">
              <p style="margin-bottom:0;">Type__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2226 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2232 ">
              <p style="margin-bottom:0;">Dynamic Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2208 ">
              <p style="margin-bottom:0;">UsageType</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2214 ">
              <p style="margin-bottom:0;">UsageType</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2220 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2226 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2232 ">
              <p style="margin-bottom:0;">Static Enum</p>
            </td>

          </tr>
        </tbody>
      </table>

## GroupClassContribution Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2562">
              <p style="margin-bottom:0;">Group Benefits Standard Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2568">
              <p style="margin-bottom:0;">Group Benefits Standard Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2574">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2580">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2586">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2562 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2568 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2574 ">
              <p style="margin-bottom:0;">GroupClassContributionName</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2580 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2586 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2562 ">
              <p style="margin-bottom:0;">Amount</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2568 ">
              <p style="margin-bottom:0;">Amount</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2574 ">
              <p style="margin-bottom:0;">ContributionAmount__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2580 ">
              <p style="margin-bottom:0;">Contribution Amount</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2586 ">
              <p style="margin-bottom:0;">Currency</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2562 ">
              <p style="margin-bottom:0;">Percentage</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2568 ">
              <p style="margin-bottom:0;">Percentage</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2574 ">
              <p style="margin-bottom:0;">ContributionPercent__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2580 ">
              <p style="margin-bottom:0;">Contribution Percent</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2586 ">
              <p style="margin-bottom:0;">Percent</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2562 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2568 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2574 ">
              <p style="margin-bottom:0;">ContributionType__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2580 ">
              <p style="margin-bottom:0;">Contribution Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2586 ">
              <p style="margin-bottom:0;">Static Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2562 ">
              <p style="margin-bottom:0;">EffectiveEndDate</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2568 ">
              <p style="margin-bottom:0;">Effective End Date</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2574 ">
              <p style="margin-bottom:0;">EffectiveEndDate__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2580 ">
              <p style="margin-bottom:0;">Effective End Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2586 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2562 ">
              <p style="margin-bottom:0;">EffectiveStartDate</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2568 ">
              <p style="margin-bottom:0;">Effective Start Date</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2574 ">
              <p style="margin-bottom:0;">EffectiveStartDate__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2580 ">
              <p style="margin-bottom:0;">Effective Start Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2586 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2562 ">
              <p style="margin-bottom:0;">GroupClass</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2568 ">
              <p style="margin-bottom:0;">GroupClass</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2574 ">
              <p style="margin-bottom:0;">GroupClassId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2580 ">
              <p style="margin-bottom:0;">Group Class</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2586 ">
              <p style="margin-bottom:0;">Parent/Child</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2562 ">
              <p style="margin-bottom:0;">MemberType</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2568 ">
              <p style="margin-bottom:0;">MemberType</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2574 ">
              <p style="margin-bottom:0;">MemberType__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2580 ">
              <p style="margin-bottom:0;">Member Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2586 ">
              <p style="margin-bottom:0;">Static Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2562 ">
              <p style="margin-bottom:0;">GroupBenefitProductCategory</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2568 ">
              <p style="margin-bottom:0;">Group Benefit Product Category</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2574 ">
              <p style="margin-bottom:0;">ProductCategory__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2580 ">
              <p style="margin-bottom:0;">Product Category</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2586 ">
              <p style="margin-bottom:0;">Dynamic Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2562 ">
              <p style="margin-bottom:0;">ContractGroupPlan</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2568 ">
              <p style="margin-bottom:0;">Contract Group Plan</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2574 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2580 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2586 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
        </tbody>
      </table>

## InsuranceContract Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2950">
              <p style="margin-bottom:0;">Group Benefits Standard Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2956">
              <p style="margin-bottom:0;">Group Benefits Standard Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2962">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2968">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e2974">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2950 ">
              <p style="margin-bottom:0;">BusinessLicense</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2956 ">
              <p style="margin-bottom:0;">Business License</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2962 ">
              <p style="margin-bottom:0;">AgencyLicenseId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2968 ">
              <p style="margin-bottom:0;">Channel Partner License</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2974 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2950 ">
              <p style="margin-bottom:0;">EnrollmentEndDate</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2956 ">
              <p style="margin-bottom:0;">Enrollment End Date</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2962 ">
              <p style="margin-bottom:0;">EnrollmentEndDate__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2968 ">
              <p style="margin-bottom:0;">Enrollment End Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2974 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2950 ">
              <p style="margin-bottom:0;">EnrollmentStartDate</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2956 ">
              <p style="margin-bottom:0;">Enrollment Start Date</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2962 ">
              <p style="margin-bottom:0;">EnrollmentStartDate__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2968 ">
              <p style="margin-bottom:0;">Enrollment Start Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2974 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2950 ">
              <p style="margin-bottom:0;">EnrollmentWaitingPeriod</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2956 ">
              <p style="margin-bottom:0;">Enrollment Waiting Period</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2962 ">
              <p style="margin-bottom:0;">EnrollmentWaitingPeriod__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2968 ">
              <p style="margin-bottom:0;">Enrollment Waiting Period</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2974 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2950 ">
              <p style="margin-bottom:0;">Producer</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2956 ">
              <p style="margin-bottom:0;">Producer</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2962 ">
              <p style="margin-bottom:0;">ProducerId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2968 ">
              <p style="margin-bottom:0;">Producer</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2974 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2950 ">
              <p style="margin-bottom:0;">BrokerageAgency</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2956 ">
              <p style="margin-bottom:0;">Brokerage Agency</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2962 ">
              <p style="margin-bottom:0;">AgencyBrokerageId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2968 ">
              <p style="margin-bottom:0;">Agency/Brokerage</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2974 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2950 ">
              <p style="margin-bottom:0;">Underwriter</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2956 ">
              <p style="margin-bottom:0;">Underwriter</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2962 ">
              <p style="margin-bottom:0;">UnderwriterId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2968 ">
              <p style="margin-bottom:0;">Underwriter</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2974 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2950 ">
              <p style="margin-bottom:0;">Enrollment Census</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2956 ">
              <p style="margin-bottom:0;">EnrollmentCensus</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2962 ">
              <p style="margin-bottom:0;">EnrollmentCensusId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2968 ">
              <p style="margin-bottom:0;">Enrollment Census</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2974 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2950 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2956 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2962 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2968 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e2974 ">
              <p style="margin-bottom:0;">Parent/Child</p>
            </td>

          </tr>
        </tbody>
      </table>

## ContractGroupPlan Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e3304">
              <p style="margin-bottom:0;">Group Benefits Standard Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e3310">
              <p style="margin-bottom:0;">Group Benefits Standard Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e3316">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e3322">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e3328">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">AccountId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Account</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">ContractId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Contract</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Parent/Child</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">EligibilityCriteria</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Eligibility Criteria</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">EligibilityCriteria__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Eligibility Criteria</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">EnrollmentStartDate</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Enrollment Start Date</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">EnrollmentStartDate__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Enrollment Start Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">EnrollmentEndDate</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Enrollment End Date</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">EnrollmentEndDate__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Enrollment End Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">EnrollmentRatingType</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Enrollment Rating Type</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">EnrollmentRatingType__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Enrollment Rating Type</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Static Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">EnrollmentWaitingPeriod</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Enrollment Waiting Period</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">EnrollmentWaitingPeriod__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Enrollment Waiting Period</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">GroupClass</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Group Class</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">GroupClassId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Group Class</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">OriginalContractPlan</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Original Contract Plan</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">ContractGroupParentPlan</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Contract Group Parent Plan</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">ParentItemId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Parent Item Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">ProductNumber</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Product Number</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">ProductNumber__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Product Number</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Number (,)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">QuoteLineItem</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Quote Line Item</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">QuoteLineItemId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Quote Line Item Id</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">GroupNumber</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Group Number</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">GroupNumber__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Group Number</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">UnitPrice</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Unit Price</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">UnitPrice__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Unit Price</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Currency</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">EffectiveEndDate</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Effective End Date</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">EffectiveEndDate__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Effective End Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">DateTime</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">EffectiveStartDate</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Effective Start Date</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">EffectiveStartDate__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Effective Start Date</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">DateTime</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">LineStatus__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Status</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Static Enum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">PricingStructure</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">Pricing Structure</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">String+clob</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3304 ">
              <p style="margin-bottom:0;">UsageType</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3310 ">
              <p style="margin-bottom:0;">UsageType</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3316 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3322 ">
              <p style="margin-bottom:0;">Not Available</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e3328 ">
              <p style="margin-bottom:0;">Static Enum</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Group Benefits Extension Package">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e4020">
              <p style="margin-bottom:0;">Group Benefits Standard Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e4026">
              <p style="margin-bottom:0;">Group Benefits Standard Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e4032">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e4038">
              <p style="margin-bottom:0;">Vlocity Group Benefit Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e4044">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4020 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4026 ">
              <p style="margin-bottom:0;">AttributesSelectedValues</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4032 ">
              <p style="margin-bottom:0;">AttributesSelectedValues__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4038 ">
              <p style="margin-bottom:0;">Attribute Selected Values</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4044 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4020 ">
              <p style="margin-bottom:0;">Attribute__c</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4026 ">
              <p style="margin-bottom:0;">Attribute</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4032 ">
              <p style="margin-bottom:0;">Attribute__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4038 ">
              <p style="margin-bottom:0;">Attribute</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4044 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4020 ">
              <p style="margin-bottom:0;">AttributeData__c</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4026 ">
              <p style="margin-bottom:0;">Attribute Data</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4032 ">
              <p style="margin-bottom:0;">AttributeData__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4038 ">
              <p style="margin-bottom:0;">Attribute Data</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4044 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4020 ">
              <p style="margin-bottom:0;">Product2Id_c</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4026 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4032 ">
              <p style="margin-bottom:0;">Product2Id_c</p>
            </td>

            <td data-label="Vlocity Group Benefit Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4038 ">
              <p style="margin-bottom:0;">Product</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4044 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4020 ">
              <p style="margin-bottom:0;">ProductChildItem__c</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4026 ">
              <p style="margin-bottom:0;">Product Child Item</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4032 ">
              <p style="margin-bottom:0;">ProductChildItem__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4038 ">
              <p style="margin-bottom:0;">Product Child Item</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4044 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
        </tbody>
      </table>

## GroupCensusMemberPlan Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e4241">
              <p style="margin-bottom:0;">Group Benefits Standard Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e4247">
              <p style="margin-bottom:0;">Group Benefits Standard Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e4253">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e4259">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e4265">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4241 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4247 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4253 ">
              <p style="margin-bottom:0;">GroupCensusMemberPlanName</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4259 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4265 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4241 ">
              <p style="margin-bottom:0;">ContractGroupPlan</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4247 ">
              <p style="margin-bottom:0;">Contract Group Plan</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4253 ">
              <p style="margin-bottom:0;">ContractLineId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4259 ">
              <p style="margin-bottom:0;">Plan</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4265 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4241 ">
              <p style="margin-bottom:0;">GroupCensusMember</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4247 ">
              <p style="margin-bottom:0;">Group Census Member</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4253 ">
              <p style="margin-bottom:0;">GroupCensusMemberId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4259 ">
              <p style="margin-bottom:0;">Census Member</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4265 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
        </tbody>
      </table>

## QuoteLineItemGroupClass Field Mapping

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e4396">
              <p style="margin-bottom:0;">Group Benefits Standard Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e4402">
              <p style="margin-bottom:0;">Group Benefits Standard Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e4408">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e4414">
              <p style="margin-bottom:0;">Vlocity Group Benefit Field Label</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d302056e4420">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4396 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4402 ">
              <p style="margin-bottom:0;">Name</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4408 ">
              <p style="margin-bottom:0;">QuoteLineItemGroupClassName</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4414 ">
              <p style="margin-bottom:0;">Name </p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4420 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4396 ">
              <p style="margin-bottom:0;">GroupClass</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4402 ">
              <p style="margin-bottom:0;">Group Class</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4408 ">
              <p style="margin-bottom:0;">GroupClassId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4414 ">
              <p style="margin-bottom:0;">Group Class </p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4420 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4396 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4402 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4408 ">
              <p style="margin-bottom:0;">QuoteId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4414 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4420 ">
              <p style="margin-bottom:0;">Parent/Child</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Group Benefits Standard Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4396 ">
              <p style="margin-bottom:0;">QuoteLineItem</p>
            </td>

            <td data-label="Group Benefits Standard Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4402 ">
              <p style="margin-bottom:0;">Quote Line Item</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4408 ">
              <p style="margin-bottom:0;">QuoteLineItemId__c</p>
            </td>

            <td data-label="Vlocity Group Benefit Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4414 ">
              <p style="margin-bottom:0;">Quote Line Item</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d302056e4420 ">
              <p style="margin-bottom:0;">Foreignkey Lookup ()</p>
            </td>

          </tr>
        </tbody>
      </table>