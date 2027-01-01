---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1667bd0f8f31367d428bb36b72bc3411dc32703cfcc4c7bf02d9b408f1a2c653
title: autoRateCommercialVehicles Lookup Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_autoratecommercialvehicles_lookup_tables_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_autoratecommercialvehicles_lookup_tables_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: feb6355060cfede9c7596e3d32c43fa34c22efb6565c556757705b03f8b666c4
description: The autoRateCommercialVehicles expression set uses lookup tables to identify ratings for your auto insurance products. You can modify these lookup tables to reflect your ratings.
products:
  - Insurance
release: "264"
---
# autoRateCommercialVehicles Lookup Tables

The autoRateCommercialVehicles expression set uses lookup tables to identify ratings for your auto insurance products. You can modify these lookup tables to reflect your ratings.

To learn how to work with lookup tables, see [Lookup Tables](https://help.salesforce.com/s/articleview?id=ind.lookup_tables_when_to_use_which.htm&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d284193e43">
              <p style="margin-bottom:0;">Lookup Table Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d284193e49">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e43 ">
              <p style="margin-bottom:0;">autoCarAltFuel</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e49 ">
              <p>Handles customer input that says whether a car uses
                alternative fuels or not.</p>
              <p>Takes a true or false input, and returns percentage
                outputs.</p>
              <p style="margin-bottom:0;">Cars with alternative fuels rate out at lower prices
                than cars without.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e43 ">
              <p style="margin-bottom:0;">autoCarBrakes</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e49 ">
              <p>Handles customer input that says whether a car has
                anti-lock brakes or not.</p>
              <p>Takes a true or false input, and returns percentage
                outputs.</p>
              <p style="margin-bottom:0;">Cars with anti-lock brakes rate out at lower prices
                than cars without anti-lock brakes.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e43 ">
              <p style="margin-bottom:0;">autoCarStability</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e49 ">
              <p>Handles customer input that says whether a car has
                anti-lock brakes or not.</p>
              <p>Takes a true or false input, and returns a percentage
                output.</p>
              <p style="margin-bottom:0;">Cars with stability control rate out slightly lower
                than cars without it.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e43 ">
              <p style="margin-bottom:0;">autoCarSymbol</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e49 ">
              <p style="margin-bottom:0;">Takes a numeric input. Returns percentage outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e43 ">
              <p style="margin-bottom:0;">autoCarTheft</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e49 ">
              <p>Handles customer input that says whether a car has an
                antitheft device or not.</p>
              <p style="margin-bottom:0;">Takes a true or false input. Returns a percentage
                output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e43 ">
              <p style="margin-bottom:0;">autoCarValue</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e49 ">
              <p style="margin-bottom:0;">Takes a numeric input. Returns numeric and percentage
                outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e43 ">
              <p style="margin-bottom:0;">autoCarYear</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e49 ">
              <p>Handles customer input of the car's year.</p>
              <p style="margin-bottom:0;">Takes a numeric input. Returns percentage outputs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e43 ">
              <p style="margin-bottom:0;">autoDeductCCD</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e49 ">
              <p>Handles the deductible a customer chooses.</p>
              <p>Takes a numeric input. Returns a percentage output.</p>
              <p style="margin-bottom:0;">The higher the deductible chosen, the lower the
                rating.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e43 ">
              <p style="margin-bottom:0;">autoLimitBIPD</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e49 ">
              <p>Handles limits for bodily injury and property damage a
                customer chooses.</p>
              <p style="margin-bottom:0;">Takes numeric inputs. Returns a percentage output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e43 ">
              <p style="margin-bottom:0;">autoLimitMED</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e49 ">
              <p>Handles the limit a customer chooses for medical
                expenses.</p>
              <p>Takes a numeric value. Returns a percentage output.</p>
              <p style="margin-bottom:0;">The higher the limit chosen, the higher the rating.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e43 ">
              <p style="margin-bottom:0;">autoLimitUM</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e49 ">
              <p>Handles the limit for uninsured motorists a customer
                chooses.</p>
              <p style="margin-bottom:0;">Takes a split numeric value. Returns a percentage
                output.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Lookup Table Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e43 ">
              <p style="margin-bottom:0;">deductCOLL</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d284193e49 ">
              <p>Handles the deductible a customer chooses for collision
                coverage.</p>
              <p style="margin-bottom:0;">Takes a numeric value. Returns a percentage output.</p>
            </td>

          </tr>
        </tbody>
      </table>