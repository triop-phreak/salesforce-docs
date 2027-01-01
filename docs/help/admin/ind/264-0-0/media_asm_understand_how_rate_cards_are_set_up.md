---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c40559a0c1d33827b5a08dc43e44a25dffffe89bae7d6ae36f17f4f831105ff
title: Rate Card Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_understand_how_rate_cards_are_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_understand_how_rate_cards_are_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f50ae789ddf06d16597c8ccebeeb20e75ca81b8172b33ee00c09e718313cca1
description: A rate card contains pricing information about media placements. Each publisher can set up multiple rate cards in the Advertising Sales Management app. When placements are added, an expression set determines which rate card is used in the media planning grid.
products:
  - Media
release: "264"
---
# Rate Card Setup

A rate card contains pricing information about media placements. Each publisher can set up multiple rate cards in the Advertising Sales Management app. When placements are added, an expression set determines which rate card is used in the media planning grid.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

With Advertising Sales Management you can create rate cards for a specific channel, demography, region, customer, and more. It provides grouped rate cards out of the box. These rate cards are grouped based on channels and demographic codes. The rate cards are set up with the demographic codes as the group key. You can use a particular rate card only when it's in Active state. The DefaultAdSalesPricingPlanHelper Apex class extracts information from different rate cards and updates the ad quote line and ad order item fields.

These are the Apex classes and methods used for determining the price of TV ad placements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
        <col style="width:20%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111215e68">Apex class</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111215e71">Method</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111215e74">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111215e77">Parameters</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d111215e80">Output</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Apex class" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e68 ">DefaultAdSalesPricingPlanImplementation</td>

          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e71 ">CopyBaseCharges</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e74 ">Populates the values for the base one time charge and base one time total of line items in the corresponding fields of the quote line item or order item.</td>

          <td data-label="Parameters" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e77 ">No parameters accepted.</td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e80 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Apex class" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e68 ">DefaultAdSalesPricingImplementation</td>

          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e71 ">CalculateQuantity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e74 ">
            <p dir="ltr">Determines the number of units based on the corresponding field in the ad quote line or the ad order item.</p>
            <p dir="ltr">Configure the field name and the unit of measure as additional parameters in the Pricing Plan step.</p>
            <p style="margin-bottom:0;">If the Pricing Model is set to per spot or flat fee, then the requested quantity field of the ad quote line or the ad order item is considered by default to calculate the number of units.</p>
          </td>

          <td data-label="Parameters" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e77 ">MediaTypeToQuantityFieldMap and MediaTypeToUOMMap</td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e80 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Apex class" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e68 ">DefaultAdSalesPricingPlanImplementation</td>

          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e71 ">GetCalculationProcedurePrice</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e74 ">Invokes the expression set and updates the price for the line item. Also maps the output of the expression set to the ad items field.</td>

          <td data-label="Parameters" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e77 ">
            <p>FetchAdCreativeSize. A boolean flag determines whether selected ad creative dimensions must be queried and sent.</p>
            <p style="margin-bottom:0;">DecisionMatrix. A boolean flag determines whether an expression set or a calculation procedure must be invoked. By default, the value is true, and an expression set is invoked.</p>
          </td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e80 ">—</td>

        </tr>
        <tr class="">
          <td data-label="Apex class" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e68 ">DefaultAdSalesPricingPlanImplementation</td>

          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e71 ">PrepareAdItemMap</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e74 ">Prepares the related ad item map and its targeting map along with the fieldToName map needed for the Expression Set input.</td>

          <td data-label="Parameters" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e77 ">
            <p>FetchToProcVariable. &lt;FieldName&gt;=&lt;InputNametoExpressionSet&gt;. For example, AdSpaceSpecification.Type = AdSpaceType</p>
            <p>FetchAdCreativeSize. A boolean flag determines whether selected ad creative dimensions must be queried and sent.</p>
            <p style="margin-bottom:0;">ItemIdSet. Set &lt;String&gt; IDs of the quote line item or order item.</p>
          </td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e80 ">
            <p>relatedItemMap</p>
            <p>fieldToNameMap</p>
            <p style="margin-bottom:0;">targetingMap</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Apex class" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e68 ">DefaultAdSalesPricingPlanHelper</td>

          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e71 ">updateAdItems</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e74 ">
            <p>Updates ad item records based on the result of the expression set.</p>
            <p style="margin-bottom:0;">The input must contain the ProcedureResults object, which contains the Map of the ad item that you’re updating. If the key matches the ad item field, then it is updated.</p>
          </td>

          <td data-label="Parameters" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e77 ">—</td>

          <td data-label="Output" class="slds-cell-wrap" style="vertical-align:top;" headers="d111215e80 ">—</td>

        </tr>
      </tbody>
    </table>

To view a sample implementation for Channel-based rate cards, download the [Advertising Sales Management channel based sample rate card implementation file](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000001VvO1/k0f12LtCHLaV7kGDEsmS_tde0IS89as1cqnP0OevFw8).

## See Also

[Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&type=5&language=en_US)

[Create and Configure a Grouped Decision Matrix](https://help.salesforce.com/s/articleView?id=ind.create_the_matrix_version_for_the_first_group.htm&type=5&language=en_US)