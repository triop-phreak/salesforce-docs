---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 446061ed3fa50fb3615e849a34f79da5160d4657713df8414e3005887ff1712d
title: Data Model Updates for Insurance FSC Winter '23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_data_model_updates_for_insurance_fsc_winter_23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_data_model_updates_for_insurance_fsc_winter_23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2fe481e4d0c4e634762571d9c1c157c97e0d56f37ade1d3943873b3d7ce0f13
description: Explore new and enhanced data model objects for this release.
products:
  - Insurance
release: "264"
---
# Data Model Updates for Insurance FSC Winter '23

Explore new and enhanced data model objects for this release.

## New Data Model Object

We added these new objects to the data model for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54597e44">
              <p style="margin-bottom:0;">New Data Model Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54597e50">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="New Data Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d54597e44 ">
              <p style="margin-bottom:0;">ContractGroupPlan</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54597e50 ">
              <p>Represents a set of plans as part of the contract between the insurance carrier and the group. This set of plans corresponds to the plans included in the quote (as Quote Line Items). Child object of Contract.</p>
              <p>This object includes these new
                fields:</p>
              <ul>
                <li>
                  <p>Attribute Selected Values: Selected values of the Product attribute. </p>
                </li>

                <li>
                  <p>Product: The product associated with the contract group plan.</p>
                </li>

                <li>
                  <p>Product Child Item: The product child item associated with the contract group plan. </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Data Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d54597e44 ">GroupCensus</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54597e50 ">
              <p>Represents a snapshot of statistics about eligible members (employees or members) of a group (employer or association) and their legal dependents. Use this entity in quoting, rating, and the subsequent enrollment process. Child object of employer or group Account.</p>
              <p>This object includes these new
                fields:</p>
              <ul>
                <li>
                  <p>Attribute Selected Values: Selected values of the Product attribute. </p>
                </li>

                <li>
                  <p>Product: The product associated with the group census. </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Data Model Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d54597e44 ">GroupCensusMember</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54597e50 ">
              <p>Represents personal information about a member, for example employee or association member, or their dependents. This object helps estimate the insurance plan cost for the group. GroupCensusMember is also used in the enrollment process to retrieve the member and dependent details. Child object of GroupCensus.</p>
              <p>This object includes these new
                fields:</p>
              <ul>
                <li>
                  <p>Attribute Selected Values: Selected values of the Product attribute.</p>
                </li>

                <li>
                  <p>Product: The product associated with the group census member.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Enhanced Data Model Objects

We added fields and made other enhancements to the following objects for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54597e183">
              <p style="margin-bottom:0;">Enhanced Data Model Objects</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d54597e189">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d54597e183 ">
              <p style="margin-bottom:0;">Quote</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54597e189 ">
              <p>This object includes the following new field:</p>
              <ul>
                <li>
                  <p>Group Census: A snapshot of statistics about eligible Members (Employees/Members) of a group (Employer/Association) and their legal dependents.
                  </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Data Model Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d54597e183 ">
              <p style="margin-bottom:0;">InsurancePolicyPaymentScheduleEntry__c</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d54597e189 ">
              <p>This object includes the following new field:</p><a name="insurance_data_model_updates_for_insurance_fsc_winter_23__uuid-8936f01e-d6d3-afa5-8570-835fc790c9fc_itemizedlist-idm3283306446371356"><!-- --></a>
              <ul id="insurance_data_model_updates_for_insurance_fsc_winter_23__uuid-8936f01e-d6d3-afa5-8570-835fc790c9fc_itemizedlist-idm3283306446371356">
                <li>
                  <p>Is Paid: Payment status for the payment schedule entry.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>