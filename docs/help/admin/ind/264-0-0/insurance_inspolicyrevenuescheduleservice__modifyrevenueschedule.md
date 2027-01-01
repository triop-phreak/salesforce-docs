---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6020e7ba260b62fca74788b7d6edf61edc86f837b439208bb359651571be1fe7
title: InsPolicyRevenueScheduleService:modifyRevenueSchedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inspolicyrevenuescheduleservice__modifyrevenueschedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyrevenuescheduleservice__modifyrevenueschedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 304c837818303457d9ee655f51c97317eb9b166c2aace4fbc19bcdda17e0f5d9
description: This service takes in the modifications done to the policy. Based on the changes to total policy premium and the modification date, it recalculates the revenue schedule to adjust the unpaid monthly premiums (unearned revenue).
products:
  - Insurance
release: "264"
---
# InsPolicyRevenueScheduleService:modifyRevenueSchedule

This service takes in the modifications done to the policy. Based on the changes to total policy premium and the modification date, it recalculates the revenue schedule to adjust the unpaid monthly premiums (unearned revenue).

This service supports the use of the Salesforce Financial Services Cloud.

Class: `InsPolicyRevenueScheduleService`

Method: `modifyRevenueSchedule`

## How It Works

1. Looks for the policy (asset) ID of the policy being modified, the transaction ID created when the policy is modified, and the effective date of the policy modification.
2. Calculates the modified revenue schedule, including the earned and unearned revenue amounts for each month from the modification effective date through the expiration date of the policy.
3. Calculates the modified revenue schedule, including the earned and unearned revenue amounts for each month from the modification effective date through the expiration date of the policy.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d348487e90">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d348487e96">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d348487e90 ">
              <p style="margin-bottom:0;">
                <code>assetId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d348487e96 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The asset (policy) Id of the new policy version.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d348487e90 ">
              <p style="margin-bottom:0;">
                <code>transactionId</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d348487e96 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">The Id of the Changed/Endorsed transaction on the original policy.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d348487e90 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d348487e96 ">
              <p>Optional.</p>
              <p>The date the modification goes into effect.</p>
              <p style="margin-bottom:0;">Defaults to today's date if left blank.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d348487e90 ">
              <p style="margin-bottom:0;">
                <code>getDataDRBundleName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d348487e96 ">
              <p id="insurance_inspolicyrevenuescheduleservice__modifyrevenueschedule__uuid-38a56bf2-fa29-a810-7570-ee374fbb5dbc_para-idm73153062022328"><a name="insurance_inspolicyrevenuescheduleservice__modifyrevenueschedule__uuid-38a56bf2-fa29-a810-7570-ee374fbb5dbc_para-idm73153062022328"><!-- --></a>The name of the Omnistudio Data Mapper this service uses to retrieve policy (asset) information.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyrevenuescheduleservice__modifyrevenueschedule__uuid-38a56bf2-fa29-a810-7570-ee374fbb5dbc_para-idm73153062489428"><a name="insurance_inspolicyrevenuescheduleservice__modifyrevenueschedule__uuid-38a56bf2-fa29-a810-7570-ee374fbb5dbc_para-idm73153062489428"><!-- --></a>If you're using Salesforce FSC, you must specify either this option or <code>getDataCustomClassName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d348487e90 ">
              <p style="margin-bottom:0;">
                <code>getDataCustomClassName</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d348487e96 ">
              <p id="insurance_inspolicyrevenuescheduleservice__modifyrevenueschedule__uuid-38a56bf2-fa29-a810-7570-ee374fbb5dbc_para-idm73153054863276"><a name="insurance_inspolicyrevenuescheduleservice__modifyrevenueschedule__uuid-38a56bf2-fa29-a810-7570-ee374fbb5dbc_para-idm73153054863276"><!-- --></a>The name of the custom class this service uses to retrieve policy (asset) information.</p>
              <p style="margin-bottom:0;" id="insurance_inspolicyrevenuescheduleservice__modifyrevenueschedule__uuid-38a56bf2-fa29-a810-7570-ee374fbb5dbc_para-idm73153055708738"><a name="insurance_inspolicyrevenuescheduleservice__modifyrevenueschedule__uuid-38a56bf2-fa29-a810-7570-ee374fbb5dbc_para-idm73153055708738"><!-- --></a>If you're using Salesforce FSC, you must specify either this option or <code>getDataDRBundleName</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d348487e90 ">
              <p style="margin-bottom:0;">
                <code>postDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d348487e96 ">
              <p>Optional.</p>
              <p>The date you posted the modification.</p>
              <p style="margin-bottom:0;">Defaults to today's date if left blank.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Input JSON

This service doesn't use the input JSON.

## Output JSON

The service does not return any useful content in the output JSON.

The service updates the database with the modified earned and unearned revenue schedule entries.