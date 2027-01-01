---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7fe99308e365fa62073d1881e9640c963ed99fe07c4c57c417d30b8632dceb9
title: Data Model Updates for Insurance FSC Spring '21
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_data_model_updates_for_insurance_fsc_spring21_7131.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_data_model_updates_for_insurance_fsc_spring21_7131.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 410e5a0aff9689a9deffb63099ffcad1505bdb9dcf2f90d4c588d6a15c280576
description: These are the data model updates for this release.
products:
  - Insurance
release: "264"
---
# Data Model Updates for Insurance FSC Spring '21

These are the data model updates for this release.

## New Data Model Objects

We added these objects to the data model for this release:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244258e42">
              <p style="margin-bottom:0;">New Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244258e48">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="New Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d244258e42 ">
              <p style="margin-bottom:0;">Insurance Policy Surcharge</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d244258e48 ">
              <p>This object represents the charges calculated for an insurance
                policy and its related assets, coverages, and participants in a
                region.</p>
              <p>This object includes the following fields:</p>
              <ul>
                <li>
                  <p>Adjustment Type: Type of
                    associated product tax and fee.</p>
                </li>

                <li>
                  <p>Refundable: Indicates if tax or
                    fee is refundable.</p>
                </li>

                <li>
                  <p>Tax/Fee Id: Product tax and fee
                    used to calculate the amount.</p>
                </li>

                <li>
                  <p>Tax/Fee Name: Name of product
                    tax and fee used to calculate the amount.</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244258e125">
              <p style="margin-bottom:0;">Enhanced Object</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d244258e131">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Enhanced Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d244258e125 ">
              <p style="margin-bottom:0;">Insurance Policy Payment Schedule Entry</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d244258e131 ">
              <p>This object represents scheduled payments including premiums,
                taxes, and fees for a policy record across the term of the
                policy.</p>
              <p>This object includes the following field:</p>
              <ul>
                <li>
                  <p>Insurance Policy Transaction:
                    Insurance policy transaction associated with the payment schedule
                    entry.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d244258e125 ">
              <p style="margin-bottom:0;">Insurance Policy Revenue Schedule Entry</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d244258e131 ">
              <p>This object represents calculated earned revenue from insurance
                premiums or other revenue sources.</p>
              <p id="insurance_t_data_model_updates_for_insurance_fsc_spring21_7131__uuid-4774921a-5e4e-6e1a-251d-9cd549dfccd8_para-idm2663226769616128"><a name="insurance_t_data_model_updates_for_insurance_fsc_spring21_7131__uuid-4774921a-5e4e-6e1a-251d-9cd549dfccd8_para-idm2663226769616128"><!-- --></a>This object includes the following field:</p>
              <ul>
                <li>
                  <p>Insurance Policy Transaction:
                    Insurance policy transaction associated with the revenue schedule
                    entry.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enhanced Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d244258e125 ">
              <p style="margin-bottom:0;">Insurance Policy</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d244258e131 ">
              <p id="insurance_t_data_model_updates_for_insurance_fsc_spring21_7131__uuid-4774921a-5e4e-6e1a-251d-9cd549dfccd8_para-idm2663226769346404"><a name="insurance_t_data_model_updates_for_insurance_fsc_spring21_7131__uuid-4774921a-5e4e-6e1a-251d-9cd549dfccd8_para-idm2663226769346404"><!-- --></a>This object includes the following field:</p>
              <ul>
                <li>
                  <p>Plan: Identifies the plan in
                    which the employee is enrolled.</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>