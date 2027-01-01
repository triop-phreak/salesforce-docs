---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05a7c8571fe7bb733dbc42159336b4620e7ff6bc9a82641296f6af7c4ac946af
title: Data Model Updates for Insurance FSC Summer '21
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_data_model_updates_for_insurance_fsc_summer21_4045.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_data_model_updates_for_insurance_fsc_summer21_4045.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 435684b43cd79a68308d2ed1107fe817b1b99fb4dcfef055dfb1af012a2665f3
description: "The data model updates for this release:"
products:
  - Insurance
release: "264"
---
# Data Model Updates for Insurance FSC Summer '21

The data model updates for this release:

## New Data Model Objects

We added these objects to the data model for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58687e42">
              <p style="margin-bottom:0;">New Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58687e48">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e42 ">
              <p style="margin-bottom:0;">Claim</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e48 ">
              <p>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Attribute Selected Values</p>
                </li>

                <li>
                  <p>Product</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e42 ">
              <p style="margin-bottom:0;">Claim Item</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e48 ">
              <p>This object includes the following fields:</p><a name="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_itemizedlist-idm3283247845848886"><!-- --></a>
              <ul id="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_itemizedlist-idm3283247845848886">
                <li>
                  <p>Attribute Selected Values</p>
                </li>

                <li>
                  <p>Product</p>
                </li>

                <li id="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_listitem-idm3283247845870570"><a name="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_listitem-idm3283247845870570"><!-- --></a>
                  <p>Product Image</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e42 ">
              <p style="margin-bottom:0;">Claim Coverage</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e48 ">
              <p style="margin-bottom:0;">No custom fields were added. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e42 ">
              <p style="margin-bottom:0;">Claim Coverage Payment Detail</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e48 ">
              <p style="margin-bottom:0;">No custom fields were added.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e42 ">
              <p style="margin-bottom:0;">Claim Coverage Reserve Adjustment</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e48 ">
              <p style="margin-bottom:0;">No custom fields were added.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e42 ">
              <p style="margin-bottom:0;">Claim Participant</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e48 ">
              <p style="margin-bottom:0;">No custom fields were added.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e42 ">
              <p style="margin-bottom:0;">Insurance Policy Terms</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e48 ">
              <p>This object represents the financial policy terms, such as limits and
                deductibles, for the policy and policy coverages. It’s the master-detail
                child object of Insurance Policy (InsurancePolicy).</p>
              <p>This object
                includes the following fields:</p><a name="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_itemizedlist-idm3283247338072196"><!-- --></a>
              <ul id="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_itemizedlist-idm3283247338072196">
                <li>
                  <p>Applicable Item</p>
                </li>

                <li>
                  <p>Attribute Class</p>
                </li>

                <li>
                  <p>Attribute Code</p>
                </li>

                <li>
                  <p>Attribute</p>
                </li>

                <li>
                  <p>Attribute Scope</p>
                </li>

                <li>
                  <p>Benefit Type</p>
                </li>

                <li id="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_listitem-idm3283247380499910"><a name="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_listitem-idm3283247380499910"><!-- --></a>
                  <p>ClaimLineItemClaimedAmount</p>
                </li>

                <li>
                  <p>Duration Type</p>
                </li>

                <li>
                  <p>Effective Year</p>
                </li>

                <li>
                  <p>Initial Amount</p>
                </li>

                <li>
                  <p>Initial Value</p>
                </li>

                <li>
                  <p>Insurance Policy Coverage</p>
                </li>

                <li>
                  <p>Policy Version</p>
                </li>

                <li>
                  <p>Insured Party</p>
                </li>

                <li>
                  <p>Insured Policy Asset</p>
                </li>

                <li>
                  <p>Is Active</p>
                </li>

                <li>
                  <p>PaymentAttempted</p>
                </li>

                <li>
                  <p>ReserveAdjustmentAttempted</p>
                </li>

                <li>
                  <p>Original Policy</p>
                </li>

                <li>
                  <p>Reference Policy Number</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e42 ">
              <p style="margin-bottom:0;">Insurance Policy Terms Tracking Entry</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e48 ">
              <p>This object represents credits and debits made against a Policy
                Financial Term. The entry is typically updated when you make Claim Payments
                against a specific Policy Financial Term, such as limits and deductibles.
                Use this object in determining the current standing of a given Policy
                Financial Term at a given point in time. This object is a master-detail
                child object of the Policy Terms.</p>
              <p>This object includes the
                following fields:</p><a name="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_itemizedlist-idm3283247339093076"><!-- --></a>
              <ul id="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_itemizedlist-idm3283247339093076">
                <li>
                  <p>Calculated Initial Amount</p>
                </li>

                <li>
                  <p>Calculated Initial Value</p>
                </li>

                <li>
                  <p>Claim</p>
                </li>

                <li>
                  <p>Claim Coverage</p>
                </li>

                <li>
                  <p>Claim Coverage Payment
                    Detail</p>
                </li>

                <li>
                  <p>Claim Item</p>
                </li>

                <li>
                  <p>Initial Amount</p>
                </li>

                <li>
                  <p>Initial Value</p>
                </li>

                <li>
                  <p>Insurance Policy Participant</p>
                </li>

                <li>
                  <p>Insured Policy Asset</p>
                </li>

                <li id="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_listitem-idm3283247499427728"><a name="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_listitem-idm3283247499427728"><!-- --></a>
                  <p>Numerical Order</p>
                </li>

                <li>
                  <p>Policy Term</p>
                </li>

                <li>
                  <p>Posted Amount</p>
                </li>

                <li>
                  <p>Posted Value</p>
                </li>

                <li>
                  <p>Remaining Amount</p>
                </li>

                <li>
                  <p>Remaining Value</p>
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
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58687e470">
              <p style="margin-bottom:0;">Enhanced Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58687e476">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Enhanced Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e470 ">
              <p style="margin-bottom:0;">Insurance Policy</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e476 ">
              <p id="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_para-idm2663226769346404"><a name="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_para-idm2663226769346404"><!-- --></a>We added the following field:</p>
              <ul>
                <li>
                  <p>Production Code: The production
                    code of the producer. </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e470 ">
              <p style="margin-bottom:0;">Vlocity Tracking Entry</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d58687e476 ">
              <p>We added the following fields:</p><a name="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_itemizedlist-idm3283247846516898"><!-- --></a>
              <ul id="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_itemizedlist-idm3283247846516898">
                <li id="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_listitem-idm3281623923258451"><a name="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_listitem-idm3281623923258451"><!-- --></a>
                  <p>Claim</p>
                </li>

                <li id="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_listitem-idm3283247846516900"><a name="insurance_t_data_model_updates_for_insurance_fsc_summer21_4045__uuid-e04761d7-6597-a2f5-f974-940fe39ee39b_listitem-idm3283247846516900"><!-- --></a>
                  <p>Claim Coverage</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>