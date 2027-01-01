---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4739e03fd24c1f41955961e2e88063767c3d66c728aa0393c18fb12680250e75
title: Group Benefits Harmonization Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_harmonization_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_harmonization_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aaeabf276b7d1db9f3d1b33198e4834a2f5043a38d26f59ed070e8c80cd8431b
description: Group Benefits harmonization involves moving Group Benefits data from custom objects in the Vlocity managed package object model to standard objects in the Salesforce object model.
products:
  - Insurance
release: "264"
---
# Group Benefits Harmonization Overview

Group Benefits harmonization involves moving Group Benefits data from custom objects in the Vlocity managed package object model to standard objects in the Salesforce object model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Existing customers can continue to use Group Benefits custom objects in the Vlocity object model, but no further enhancements will be provided in the Vlocity Health and Vlocity Insurance Managed Package. Not sure whether or when to harmonize your org? See [When to Harmonize](https://help.salesforce.com/s/articleView?id=ind.insurance_when_to_harmonize.htm&release=264.0.0&type=5 "It's your choice to harmonize or not to harmonize, and when to do it. We have different recommendations based on whether you're a new or existing customer.").

For details on the harmonized objects and the field mappings for each object, see [Vlocity Object to Group Benefits Standard Object Model Mapping](https://help.salesforce.com/s/articleView?id=ind.insurance_vlocity_object_to_group_benefits_standard_object_model_mapping.htm&release=264.0.0&type=5 "Learn how fields in the Vlocity Group Benefits object model correspond to fields in the Salesforce object model. Use these field mappings when you create scripts that move Group Benefits data from one model to the other.").

## Group Insurance Data Model in a Harmonized Org

Group Census holds the summary information derived from the Group Census Member records. This child object of Employee or Group Account can have multiple Group Census Members records associated with it.

The Group Class object defines the employee classes such as Executives and Managers. Define the employee and employer contribution percentages on the premium in the Group Class Contribution object. Each account can have multiple Group Classes and Group Class Contributions.

The Quote and Quote Line Items are existing objects in the quoting process. After you finalize the quote, an insurance contract is created, which holds the insurance-specific contract information.

When a carrier signs a contract, it becomes a part of the Contract Group Plan. Each Census Member can then enroll in the insurance plan. Group Census Member Plan is a junction object that connects Group Census Member and Contract Group Plan.

For a high-level look at the harmonized data model, look at the following diagram. The objects shown in blue are new standard Salesforce objects that correspond to the existing objects in the Vlocity Health and Insurance Package.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d265611e83">
              <p style="margin-bottom:0;">Object in Standard Group Benefits Data Model</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d265611e89">
              <p style="margin-bottom:0;">Description </p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object in Standard Group Benefits Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e83 ">
              <p style="margin-bottom:0;">
                <a href="https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_groupcensus.htm" target="_blank">Group Census</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e89 ">
              <p style="margin-bottom:0;">Represents a snapshot of statistics about eligible members (employees or members) of a group (employer or association) and their legal dependents. Use this entity in quoting, rating, and the subsequent enrollment process. Child object of employer or group Account.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object in Standard Group Benefits Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e83 ">
              <p style="margin-bottom:0;">
                <a href="https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_groupcensusmember.htm" target="_blank">Group Census Member</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e89 ">
              <p style="margin-bottom:0;">Represents personal information about a member, for example employee or association member, or their dependents. GroupCensusMember is used to estimate the insurance plan cost for the group. GroupCensusMember is also used in the enrollment process to retrieve the member and dependent details. Child object of GroupCensus.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object in Standard Group Benefits Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e83 ">
              <p style="margin-bottom:0;">
                <a href="https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_groupclass.htm" target="_blank">Group Class</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e89 ">
              <p style="margin-bottom:0;">Represents the classification of group members that receive similar benefits. Example classes include executives, union, and office workers. Child object of employer or group Account.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object in Standard Group Benefits Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e83 ">
              <p style="margin-bottom:0;">
                <a href="https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_groupclasscontribution.htm" target="_blank">Group Class Contribution</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e89 ">
              <p style="margin-bottom:0;">Represents employer or group contributions for GroupClass members and their dependents on a per product category such as medical, dental, or vision. Child object of GroupClass.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object in Standard Group Benefits Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e83 ">
              <p style="margin-bottom:0;">
                <a href="https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_insurancecontract.htm" target="_blank">Insurance Contract</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e89 ">
              <p style="margin-bottom:0;">Represents insurance-specific contract information. Extension of Contract.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object in Standard Group Benefits Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e83 ">
              <p style="margin-bottom:0;">
                <a href="https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_contractgroupplan.htm" target="_blank">Contract Group Plan</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e89 ">
              <p style="margin-bottom:0;">Represents a set of plans as part of the contract between the insurance carrier and the group. This set of plans corresponds to the plans included in the quote (as Quote Line Items). Child object of Contract.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object in Standard Group Benefits Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e83 ">
              <p style="margin-bottom:0;">
                <a href="https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_groupcensusmemberplan.htm" target="_blank">Group Census Member Plan</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e89 ">
              <p style="margin-bottom:0;">Represents the association of GroupCensusMember and ContractGroupPlan. Use this entity when census data includes previous member enrollment plan details and new member plan details. You can populate GroupCensusMemberPlan by reading the enrollment census in the enrollment services before creating insurance policies.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object in Standard Group Benefits Data Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e83 ">
              <p style="margin-bottom:0;">
                <a href="https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_quotelineitemgroupclass.htm" target="_blank">Quote Line Item Group Class</a>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d265611e89 ">
              <p style="margin-bottom:0;">Represents the association of a Quote Line Item to GroupClass. Use this entity for large group quoting process when multiple group classes are attributed on a single quote line item. Child object of Quote.</p>
            </td>

          </tr>
        </tbody>
      </table>

![The updated Group Insurance Data Model.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/g/group_benefits_data_model_1.png)

## Customer Experience Based on Licensing

To use group benefits in the Salesforce data model, check your add-on licenses and permission set license assignments. Financial Services Cloud and Health Cloud have different requirements. See [Give Users Access to Group Benefits in the Salesforce Data Model](https://help.salesforce.com/s/articleView?id=ind.insurance_give_users_access_to_group_benefits.htm&release=264.0.0&type=5 "To use group benefits in the Salesforce data model, check your add-on licenses and permission set license assignments.").