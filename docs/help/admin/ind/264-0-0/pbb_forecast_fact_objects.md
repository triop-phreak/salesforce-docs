---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aacc19147366289859d25b050d2c1fc4e606ca12b0f5c03eb4855a6f473fd3fa
title: Forecast Fact Objects with Program Based Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_forecast_fact_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_forecast_fact_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94d59508378ce51beb377f3f2e07bdfd858664c3695aa854cf6a9f7c778d957d
description: These predefined forecast fact objects are available with Program Based Business.
products:
  - Manufacturing
release: "264"
---
# Forecast Fact Objects with Program Based Business

These predefined forecast fact objects are available with Program Based Business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113068e71">Fact Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113068e74">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113068e77">Predefined Dimensions</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113068e80">Predefined Measures</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Fact Object" class="slds-cell-wrap" id="pbb_forecast_fact_objects__mfg_program_forecast_fact" rowspan="8" style="vertical-align:top;" headers="d113068e71 ">Manufacturing Program Forecast Fact</td>

          <td data-label="Description" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d113068e74 ">Stores information about the generated manufacturing program forecast
            records.</td>

          <td data-label="Predefined Dimensions" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e77 ">Production Location: Production location of the customer.</td>

          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Market Share Percent: A percentage that represents the market share of the total number
            of product units. For example, if an OEM is planning to manufacture 10,000 cars of the ABC
            model in December 2021 and 25% will be manufactured at plant XYZ, 25% is the market
            share.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Dimensions" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e77 ">Period: Calendar period associated with the manufacturing program forecast fact record.
            Period can be of type monthly, quarterly, or yearly.</td>

          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Expected Revenue Per Unit: Expected revenue per unit of the product.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Dimensions" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d113068e77 ">&nbsp;</td>

          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Forecasted Revenue: Forecasted revenue of the manufacturing program, calculated by
            multiplying the forecasted quantity with the market share percent.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Forecasted Quantity: Forecasted quantity of the product associated with the
            manufacturing program.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Previous Period Product Quantity: Product quantity in the previous period.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Adjusted Forecasted Quantity: Adjusted value of the forecasted quantity.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Adjusted Forecasted Revenue: Adjusted value of the forecasted revenue.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Product Quantity: Total number of units of the product that is manufactured as part of
            the program.</td>

        </tr>
        <tr class="">
          <td data-label="Fact Object" class="slds-cell-wrap" id="pbb_forecast_fact_objects__mfg_program_variant_forecast_fact" rowspan="4" style="vertical-align:top;" headers="d113068e71 ">Manufacturing Program Variant
            Forecast Fact</td>

          <td data-label="Description" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d113068e74 ">Stores information about the generated manufacturing program product
            variant forecast records.</td>

          <td data-label="Predefined Dimensions" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e77 ">Production Location: Production location of the customer.</td>

          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Market Share Percent: Market share of the total number of variant product units in
            percent.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Dimensions" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e77 ">Production Model: Model associated with the manufacturing program variant forecast fact
            record.</td>

          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Forecasted Quantity: Forecasted quantity of the product variant.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Dimensions" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e77 ">Product Variant: Product variant associated with the manufacturing program product
            variant forecast fact record. A variant is the same product with a different option. For
            example, a car model can be available in multiple colors. Each color of the model will be its
            variant.</td>

          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Adjusted Forecasted Quantity: Adjusted value of the forecasted quantity.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Dimensions" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e77 ">Calendar Period: Calendar period associated with the manufacturing program product
            variant forecast fact record.</td>

          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Fact Object" class="slds-cell-wrap" id="pbb_forecast_fact_objects__mfg_program_component_forecast_fact" rowspan="9" style="vertical-align:top;" headers="d113068e71 ">Manufacturing Program Component
            Forecast Fact</td>

          <td data-label="Description" class="slds-cell-wrap" rowspan="9" style="vertical-align:top;" headers="d113068e74 ">Stores information about the generated manufacturing program component
            forecast records.</td>

          <td data-label="Predefined Dimensions" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e77 ">Production Location: Production location of the customer.</td>

          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Forecasted Quantity: Forecasted quantity of the product variant component.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Dimensions" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e77 ">Product Variant: Product variant associated with the manufacturing program product
            variant forecast fact record.</td>

          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Forecasted Revenue: Forecasted revenue from the product variant component.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Dimensions" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e77 ">Product Component: Component of the product variant that’s associated with the
            manufacturing program product variant component forecast fact record.</td>

          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Total Fixed Cost: Total fixed cost of a unit of the product variant component.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Dimensions" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e77 ">Period: Period associated with the manufacturing program product variant component
            forecast fact record.</td>

          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Variable Cost Per Unit: Variable cost of a unit of the product variant
            component.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Dimensions" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d113068e77 ">&nbsp;</td>

          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Selling Price Per Unit: Selling price of a unit of the product variant
            component.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Total Cost: Total cost of a unit of the product variant component,calculated by adding
            the total fixed cost per unit, variable cost per unit, and the selling price per
            unit.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Adjusted Forecasted Quantity: Adjusted value of the forecasted quantity.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Adjusted Forecasted Revenue: Adjusted value of the forecasted revenue.</td>

        </tr>
        <tr class="">
          <td data-label="Predefined Measures" class="slds-cell-wrap" style="vertical-align:top;" headers="d113068e80 ">Expected Profit Percent: Expected profit from the product variant component in
            percent.</td>

        </tr>
      </tbody>
    </table>