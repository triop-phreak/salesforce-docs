---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0011eb55b1e063f0a38a5a8fa4284b2d12f3338bb804458e108ca57cfd20588
title: Pricing Matrices for Attribute-Based Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_pricing_matrices_for_attribute_based_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_pricing_matrices_for_attribute_based_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 737718e3033e8b9f87ca97413776beccc479a44fa6dc22b6f0d83fa2e8cc30f7
description: To speed your deployment, Salesforce provides pre-configured calculation procedures and matrices for attribute-based pricing.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Pricing Matrices for Attribute-Based Pricing

To speed your deployment, Salesforce provides pre-configured calculation procedures and matrices for attribute-based pricing.

Starting in the Summer '18 release, you use pricing plans and calculation matrices to price products using attributes. The standard calculation matrices store the combinations of product configurations and their corresponding prices. The pricing plan service overrides the product's base price with the price specified for each permutation defined in the standard calculation matrix. If any permutations aren’t defined, the pricing plan service defaults to the base price listed in the shared catalog.

An easy way to ensure that all permutations are captured in the calculation matrix is to set the product's base price to $100,000,000. That way, users quickly let you know if a permutation slips through the matrix!

If you’ve installed the Attribute/Volume Based Pricing DataPack, you should have the following records in your org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252252e53">
              <p style="margin-bottom:0;">Calculation Procedure</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252252e59">
              <p style="margin-bottom:0;">Calculation Matrix</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252252e65">
              <p style="margin-bottom:0;">DataPack</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Calculation Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e53 ">
              <p style="margin-bottom:0;">AttributePricing</p>
            </td>

            <td data-label="Calculation Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e59 ">
              <p style="margin-bottom:0;">AttributePricingMatrix</p>
            </td>

            <td data-label="DataPack" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e65 ">
              <p style="margin-bottom:0;">AttributePricingDataPack.json</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e53 ">
              <p style="margin-bottom:0;">SourceTargetAttributePricingProcedure</p>
            </td>

            <td data-label="Calculation Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e59 ">
              <p style="margin-bottom:0;">SourceTargetAttributePricingMatrix</p>
            </td>

            <td data-label="DataPack" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e65 ">
              <p style="margin-bottom:0;">SourceTargetAttributePricingDataPack.json</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calculation Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e53 ">
              <p style="margin-bottom:0;">RangeAttributePricingProcedure</p>
            </td>

            <td data-label="Calculation Matrix" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e59 ">
              <p style="margin-bottom:0;">RangeAttributePricingMatrix</p>
            </td>

            <td data-label="DataPack" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e65 ">
              <p style="margin-bottom:0;">RangeAttributePricingDataPack.json</p>
            </td>

          </tr>
        </tbody>
      </table>

Each DataPack corresponds to a type of attribute-based pricing and has a standard calculation matrix that has been configured to support it. You can deploy one, two, or all of these matrices depending on the type of attribute-based pricing that you need. After importing the DataPacks into your org, go to Vlocity Calculation Matrices to add data to the matrices.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Vlocity Communications supports only standard calculation matrices. It doesn’t currently support grouped calculation matrices, row-versioned calculation matrices, or wildcards in calculation matrices. For a description of each, see [Calculation Matrices](https://help.salesforce.com/s/articleView?id=xcloud.os_calculation_matrices.htm&type=5&language=en_US).

## Attribute-Based Pricing Calculation Matrices

The pre-configured calculation matrices contain the following columns.

Don’t change the header names of the columns in the calculation matrix. The `PricingPlanHelper.cls` expects these column names and fails if they aren’t found. The only header change you can make is to change the field names in the range attribute-based pricing matrix.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252252e188">
              <p style="margin-bottom:0;">Header Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252252e194">
              <p style="margin-bottom:0;">Header Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252252e200">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252252e206">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Header Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e188 ">
              <p style="margin-bottom:0;">Source Product Name</p>
            </td>

            <td data-label="Header Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e194 ">
              <p style="margin-bottom:0;">Input</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e200 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e206 ">
              <p style="margin-bottom:0;">Product name</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Header Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e188 ">
              <p style="margin-bottom:0;">Source Product Code</p>
            </td>

            <td data-label="Header Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e194 ">
              <p style="margin-bottom:0;">Input</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e200 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e206 ">
              <p style="margin-bottom:0;">Product code is the key for the matching algorithm used in the <code>PricingPlanHelper.cls</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Header Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e188 ">
              <p style="margin-bottom:0;">Characteristic Name</p>
            </td>

            <td data-label="Header Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e194 ">
              <p style="margin-bottom:0;">Input</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e200 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e206 ">
              <p style="margin-bottom:0;">Attribute name associated with the product. Specify multiple attributes using a semi-colon-delimited list.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Header Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e188 ">
              <p style="margin-bottom:0;">Characteristic Value</p>
            </td>

            <td data-label="Header Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e194 ">
              <p style="margin-bottom:0;">Input</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e200 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e206 ">
              <p style="margin-bottom:0;">Attribute value associated with the product attribute. Specify multiple attributes using a semi-colon-delimited list in the same order as the corresponding attributes. By default, <span class="apiname">PricingPlanHelper.cls</span> evaluates attribute display labels when looking for a match, but you can change this behavior using the <samp class="parmname">UseDisplayTextForValues</samp> parameter. To learn more, see <a href="https://help.salesforce.com/s/articleView?id=ind.comms_set_up_a_custom_pricing_step_for_attribute_based_pricing.htm&amp;release=264.0.0&amp;type=5" title="After you implement the Apex classes, calculation procedures, and matrices included in the Attribute/Volume Based Pricing DataPack, create a new step in the Default Pricing Plan.">Set Up a Custom Pricing Step for Attribute-Based Pricing</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Header Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e188 ">
              <p style="margin-bottom:0;">MRC</p>
            </td>

            <td data-label="Header Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e194 ">
              <p style="margin-bottom:0;">Output</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e200 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e206 ">
              <p style="margin-bottom:0;">Recurring monthly charge. Doesn’t need to match an existing pricing element value in the price list that is used for the order, quote, or opportunity order.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Header Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e188 ">
              <p style="margin-bottom:0;">NRC</p>
            </td>

            <td data-label="Header Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e194 ">
              <p style="margin-bottom:0;">Output</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e200 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e206 ">
              <p style="margin-bottom:0;">Non-recurring charge or one-time charge. Doesn’t need to match an existing pricing element value on the price list that is used for the order, quote, or opportunity order.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Header Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e188 ">
              <p style="margin-bottom:0;">Target Product Name</p>
            </td>

            <td data-label="Header Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e194 ">
              <p style="margin-bottom:0;">Output</p>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e200 ">
              <p style="margin-bottom:0;">Text</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d252252e206 ">
              <p style="margin-bottom:0;">Used only for source/target or range pricing. Specifies the target product name to which the pricing override is applied. If no path is specified in the pricing plan step, pricing override is applied to all target products that match the target product name. If a path is specified, however, pricing override is applied specifically to the path + Target Product Name that is defined.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Range attribute-based pricing calculation matrices also can include any field or attribute of data type **Number** on order line item, quote product, or opportunity product sObjects. Create column headers in your matrix for those fields using the API field name, such as **Quantity** or **vlocity\_cmt\_\_EffectiveQuantity\_\_c**.

## Set up the Calculation Matrices

Each calculation matrix corresponds to a type of attribute-based pricing and includes all of the columns needed for each type. Before you deploy any of these matrices, you must populate them with data.

**Types of Attribute-Based Pricing and Their Calculation Matrices**

![Types Of ABP](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/types_of_attribute_based_pricing_matrices.jpg)

- [Set Up AttributePricingMatrix](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_attributepricingmatrix.htm&release=264.0.0&type=5 "The AttributePricingMatrix enables you to implement standard attribute-based pricing. This calculation matrix is pre-configured with the column headers that define the source products, the product attributes, the MRC, the NRC, and the usage prices.")
- [Source Target Attribute-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_sourcetargetattributepricingmatrix.htm&release=264.0.0&type=5 "SourceTargetAttributePricingMatrix enables you to implement attribute-based pricing based on source and target products. Using this approach, you can adjust pricing for one product based upon the attributes of another product. You can also use a parameter on the pricing plan step to specify the path to specific products in a bundle.")
- [Setting Up the RangeAttributePricingMatrix](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_rangeattributepricingmatrix.htm&release=264.0.0&type=5 "The RangeAttributePricingMatrix enables you to implement attribute-based pricing that evaluates a range of numeric values in an attribute or a field. Using this approach, you can override pricing for a product when, for example, the Quantity field on the line item exceeds a certain threshold or the numeric value of an attribute falls within a certain range. You can also use this matrix to allow volume-based pricing simply based on quantity alone (no attributes necessary).")

If additional performance is required, see [Caching Calculation Matrices for Performance](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_cache_for_calculation_matrices_for_performance.htm&release=264.0.0&type=5 "To optimize performance for large calculation matrices or pricing plans that have many attribute-based pricing steps, you can cache your calculation matrices in the platform cache.").

- **[Set Up AttributePricingMatrix](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_attributepricingmatrix.htm&release=264.0.0&type=5)**  
    The AttributePricingMatrix enables you to implement standard attribute-based pricing. This calculation matrix is pre-configured with the column headers that define the source products, the product attributes, the MRC, the NRC, and the usage prices.
- **[Setting Up SourceTargetAttributePricingMatrix](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_sourcetargetattributepricingmatrix.htm&release=264.0.0&type=5)**  
    SourceTargetAttributePricingMatrix enables you to implement attribute-based pricing based on source and target products. Using this approach, you can adjust pricing for one product based upon the attributes of another product. You can also use a parameter on the pricing plan step to specify the path to specific products in a bundle.
- **[Setting Up RangeAttributePricingMatrix](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_rangeattributepricingmatrix.htm&release=264.0.0&type=5)**  
    The RangeAttributePricingMatrix enables you to implement attribute-based pricing that evaluates a range of numeric values in an attribute or a field. Using this approach, you can override pricing for a product when, for example, the **Quantity** field on the line item exceeds a certain threshold or the numeric value of an attribute falls within a certain range. You can also use this matrix to allow volume-based pricing simply based on quantity alone (no attributes necessary).
- **[Set Up Cache for Calculation Matrices for Performance](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_cache_for_calculation_matrices_for_performance.htm&release=264.0.0&type=5)**  
    To optimize performance for large calculation matrices or pricing plans that have many attribute-based pricing steps, you can cache your calculation matrices in the platform cache.