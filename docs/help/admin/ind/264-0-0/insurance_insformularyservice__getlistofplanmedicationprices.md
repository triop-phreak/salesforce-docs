---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbdfbaecfcab9541225b3c95abcab27515902562350f1a104cfc47bc1325e531
title: InsFormularyService:getListOfPlanMedicationPrices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insformularyservice__getlistofplanmedicationprices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insformularyservice__getlistofplanmedicationprices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02cde3758f04bb16725eaa8723e2870547e3ef5bdb1052ed56f3d30a5e97bb04
description: Use this service to get a list of prices for covered drugs within a provider network, including copay calculation.
products:
  - Insurance
release: "264"
---
# InsFormularyService:getListOfPlanMedicationPrices

Use this service to get a list of prices for covered drugs within a provider network, including copay calculation.

Class: `InsFormularyService`

Method: `getListOfPlanMedicationPrices`

## How It Works

1. Uses `ProviderNetworkFormularyDrugPrice_c` and `getListOfPlanMedicationPrices` for the list of negotiated drug prices between the provider network and pharmacy.
2. Calculates the drug's copay amounts based on the drug's formulary tier, which can be either a fixed copay amount or a percentage of the negotiated amount between the provider network and the pharmacy, using `FormularyDrugId__r` , `FormularyTierId__r` , `CoPayPercent__c`, or `CoPayAmount__c`.
3. Output `result` provides list with drug's calculated copay amount, together with network and pharmacy names.

## Remote Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d250366e105">
              <p style="margin-bottom:0;">Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d250366e111">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250366e105 ">
              <p style="margin-bottom:0;">
                <code>formularyDrugIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250366e111 ">
              <p>Required.</p>
              <p style="margin-bottom:0;">One or more IDs based on the result of the
                FormularyServiceHandler's <code>getListOfCoveredDrugs</code>
                function.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250366e105 ">
              <p style="margin-bottom:0;">
                <code>networkIds</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250366e111 ">
              <p>Optional.</p>
              <p style="margin-bottom:0;">Network Ids to filter the result, to show only
                the amounts from the selected networks.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250366e105 ">
              <p style="margin-bottom:0;">
                <code>effectiveDate</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250366e111 ">
              <p style="margin-bottom:0;">Optional.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250366e105 ">
              <p style="margin-bottom:0;">
                <code>longitude</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250366e111 ">
              <p>Optional.</p>
              <p>Must be used with
                <code>latitude</code>.
              </p>
              <p>Sorts results according to distance
                closest to point selected.</p>
              <p style="margin-bottom:0;">Works only if the Pharmacy’s
                (Account) <code>BillingLongitude</code> and <code>BillingLatitude</code>
                are in use.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d250366e105 ">
              <p style="margin-bottom:0;">
                <code>latitude</code>
              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d250366e111 ">
              <p>Optional.</p>
              <p>Must be used with
                <code>longitude</code>.
              </p>
              <p>Sorts results according to distance
                closest to point selected.</p>
              <p style="margin-bottom:0;">Works only if the Pharmacy’s
                (Account) <code>BillingLongitude</code> and <code>BillingLatitude</code>
                are in use.</p>
            </td>

          </tr>
        </tbody>
      </table>