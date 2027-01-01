---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6699562ea6644b83d875aad655edc0116a13fd0467433cef8b851a72faac8671
title: Pricing Orchestrator for Work Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_lightning_web_component_pricing_orchestrator_for_work_estimation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_lightning_web_component_pricing_orchestrator_for_work_estimation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b506cf8a788fe90fce26feab56e6878c568151d76f08ff85e17279430f753a2
description: You can combine quote line items (QLIs) and their chosen coverages into a Pricing Data output. This output is compatible with the Work Estimation Coverages Context or other extensions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Pricing Orchestrator for Work Estimation

You can combine quote line items (QLIs) and their chosen coverages into a Pricing Data output. This output is compatible with the Work Estimation Coverages Context or other extensions.

## Input Fields

These are the parameters to configure the pricing behavior for your QLIs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Quote ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Specifies ID for QLIs, which are priced.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Disable Pricing</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates whether the pricing is disabled by giving an output. It skips the pricing call in Out of the Box flow logic.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Visit Product Identifier Field API Name (mandatory)</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the API name in the QLIs used to identify the visit product.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Visit Product Identifier Field Value (mandatory)</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the ID on the QLIs for a Visit product.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Event Co-Relation ID</td><td class="slds-cell-wrap" style="vertical-align:top;">Indicates the ID to track the events produced and consumed during LMS.</td></tr></tbody></table>

## Output Fields

These are the parameters to configure the pricing details for the QLIs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Field Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Pricing Data</td><td class="slds-cell-wrap" style="vertical-align:top;">Provides the pricing engine with a list of QLIs, ensuring you link each item to its specific coverage such as warranty.</td></tr></tbody></table>

## Published LMS Events and Triggers

These are the events and their trigger condition to signal either a data-fetching error or a successful pricing calculation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Event Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Trigger Condition</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">loaderstatus</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers if an error occurs when fetching these data with the status as false:</p>
              <ul>
                <li>Quote Line Items</li>

                <li>Entitlements</li>

                <li>Asset Warranties</li>

                <li>Contract Line Items</li>

                <li>Product Warranty Terms</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">showtoast</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>This event triggers if an error occurs when fetching these data:</p>
              <ul>
                <li>Quote Line Items</li>

                <li>Entitlements</li>

                <li>Asset Warranties</li>

                <li>Contract Line Items</li>

                <li>Product Warranty Terms</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">navigation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This event triggers after calculating the pricing data output.</td>

          </tr>
        </tbody>
      </table>

## LMS Events Monitored

These are the events and their triggers monitored during the pricing calculation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Event Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Trigger Monitored</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">initiatepricing</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Initiates queries to fetch these data for appropriate coverage:</p>
              <ul>
                <li>QLIs</li>

                <li>Entitlements</li>

                <li>Asset Warranties</li>

                <li>Contract Line Items</li>

                <li>Product Warranty Terms</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">selectedcoverages</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Saves the message payload with selected coverages data for calculating the Pricing
              Data output.</td>

          </tr>
        </tbody>
      </table>