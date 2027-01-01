---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 969aebeb66e72b58970fc5b065327cae8d623695a8a1fe252e4bd1095070a4a3
title: Set Up a Custom Pricing Step for Attribute-Based Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_a_custom_pricing_step_for_attribute_based_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_a_custom_pricing_step_for_attribute_based_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 312ded172cbf284c5e15fe50a54843bf4c45bccef88fad8383adc2e48eb3f0a2
description: After you implement the Apex classes, calculation procedures, and matrices included in the Attribute/Volume Based Pricing DataPack, create a new step in the Default Pricing Plan.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up a Custom Pricing Step for Attribute-Based Pricing

After you implement the Apex classes, calculation procedures, and matrices included in the Attribute/Volume Based Pricing DataPack, create a new step in the **Default Pricing Plan**.

After you create your custom pricing plan step, see attribute-based pricing in action: [Attribute Based Pricing at Runtime](https://help.salesforce.com/s/articleView?id=ind.comms_test_for_attribute_based_pricing_at_runtime.htm&release=264.0.0&type=5 "To test attribute-based pricing, create an order and add a product to the cart that is listed in your calculation matrix. Set the attributes (or fields, if you have implemented range attribute-based pricing) as needed to trigger the attribute-based pricing.").

1. Go to **Vlocity Product Console**.
2. In the Dashboard in the **Pricing** area, click the search icon next to **Pricing Plan**, and press Enter. The **Default Pricing Plan** is displayed.
3. Click on the **Default Pricing Plan**, and then click **Pricing Plan Steps** in the sidebar.
4. Click **New Item**.
5. Enter the following information.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242082e107">
                    <p style="margin-bottom:0;">Property</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242082e113">
                    <p style="margin-bottom:0;">Value</p>
                  </th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242082e119">
                    <p style="margin-bottom:0;">Notes</p>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e107 ">
                    <p style="margin-bottom:0;">Name</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e113 ">
                    <p style="margin-bottom:0;">Calculate Attribute Based Pricing</p>
                  </td>

                  <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e119 ">
                    <p style="margin-bottom:0;">If you create multiple steps for each type of attribute-based pricing, change the Name to reflect each type.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e107 ">
                    <p style="margin-bottom:0;">Description</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e113 ">
                    <p style="margin-bottom:0;">Custom pricing step</p>
                  </td>

                  <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e119 ">&nbsp;</td>

                </tr>
                <tr class="">
                  <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e107 ">
                    <p style="margin-bottom:0;">Implementation Name</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e113 ">
                    <p style="margin-bottom:0;">CustomPricingPlanStepImpl</p>
                  </td>

                  <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e119 ">
                    <p style="margin-bottom:0;">The Apex class included in the Attribute/Volume Based Pricing DataPack</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e107 ">
                    <p style="margin-bottom:0;">Method Name</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e113 ">
                    <p style="margin-bottom:0;">GetMatrixPrice</p>
                  </td>

                  <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e119 ">
                    <p style="margin-bottom:0;">The method in CustomPricingPlanStepImpl.cls</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e107 ">
                    <p style="margin-bottom:0;">Sequence</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e113 ">
                    <p style="margin-bottom:0;">[0-9]</p>
                  </td>

                  <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e119 ">
                    <p style="margin-bottom:0;">Must be less than 10 All attribute-based pricing steps must occur before the <strong class="uicontrol">Initialize Pricing Context</strong> step.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e107 ">
                    <p style="margin-bottom:0;">Active</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e113 ">
                    <p style="margin-bottom:0;">Click to select</p>
                  </td>

                  <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e119 ">
                    <p style="margin-bottom:0;">The <strong class="uicontrol">Active</strong> flag is honored by the Pricing Plan Service, so you can use this flag during testing to turn steps on or off.</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e107 ">
                    <p style="margin-bottom:0;">Parameters</p>
                  </td>

                  <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e113 ">
                    <p style="margin-bottom:0;">Click the pencil icon and follow the instructions below.</p>
                  </td>

                  <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e119 ">
                    <p style="margin-bottom:0;">These parameters are passed to CustomPricingPlanStepImpl.cls.</p>
                  </td>

                </tr>
              </tbody>
            </table>
6. Create Pricing Plan Step Parameters and review Additional Pricing Plan Step Parameters.

## Create Pricing Plan Step Parameters

If you do not see the parameters field, confirm that your deployment is on the Summer '18 or later release of ​Salesforce Industries Communications, Media, and Energy. If it is, then you must complete the post-install steps.

In the Parameters dialog, enter as many parameters as needed. To get started, click the plus icon.

![Parameter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/parameters_box.jpg)

The table below lists the parameters that are used in the calculation procedures and matrices that are supplied as part of the **Attribute/Volume Based Pricing** DataPack.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242082e352">
                <p style="margin-bottom:0;">First Box</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242082e358">
                <p style="margin-bottom:0;">Second Box</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242082e364">
                <p style="margin-bottom:0;">Notes</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="First Box" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e352 ">
                <p style="margin-bottom:0;">
                  <kbd>ProcedureName</kbd>
                </p>
              </td>

              <td data-label="Second Box" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e358 ">
                <p style="margin-bottom:0;">Enter the name of the calculation procedure</p>
              </td>

              <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e364 ">
                <p>If you have imported the Attribute/Volume Based Pricing DataPack, enter the appropriate calculation procedure from the list below:</p>
                <ul>
                  <li>
                    <p>
                      <kbd>AttributePricingProcedure</kbd>
                    </p>
                  </li>

                  <li>
                    <p>
                      <kbd>SourceTargetAttributePricingProcedure</kbd>
                    </p>
                  </li>

                  <li>
                    <p>
                      <kbd>RangeAttributePricingProcedure</kbd>
                    </p>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="First Box" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e352 ">
                <p style="margin-bottom:0;">
                  <kbd>MatrixName</kbd>
                </p>
              </td>

              <td data-label="Second Box" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e358 ">
                <p style="margin-bottom:0;">Enter the name of the calculation matrix</p>
              </td>

              <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e364 ">
                <p>If you have imported the Attribute/Volume Based Pricing DataPack, enter the appropriate calculation matrix from the list below:</p>
                <ul>
                  <li>
                    <p>
                      <kbd>AttributePricingMatrix</kbd>
                    </p>
                  </li>

                  <li>
                    <p>
                      <kbd>SourceTargetAttributePricingMatrix</kbd>
                    </p>
                  </li>

                  <li>
                    <p>
                      <kbd>RangeAttributePricingMatrix</kbd>
                    </p>
                  </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="First Box" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e352 ">
                <p style="margin-bottom:0;">
                  <kbd>UseDisplayTextForValues</kbd>
                </p>
              </td>

              <td data-label="Second Box" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e358 ">
                <p style="margin-bottom:0;">
                  <kbd>false</kbd>
                </p>
              </td>

              <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e364 ">
                <p style="margin-bottom:0;">(Optional) The default behavior is for <span class="apiname">PricingPlanHelper.cls</span> to evaluate attribute display labels when looking for a match. You can change this behavior using the <samp class="parmname">UseDisplayTextForValues</samp> parameter. To use attribute picklist item's values rather than display labels, set this to&nbsp;<code>false</code>.</p>
              </td>

            </tr>
          </tbody>
        </table>

![Parameter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/pricing_step_parameters.jpg)

## Additional Pricing Plan Step Parameters

The following table lists additional parameters that are supported for source-target or range attribute-based pricing.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242082e561">
                <p style="margin-bottom:0;">First Box</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242082e567">
                <p style="margin-bottom:0;">Second Box</p>
              </th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d242082e573">
                <p style="margin-bottom:0;">Notes</p>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="First Box" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e561 ">
                <p style="margin-bottom:0;">Path1</p>
              </td>

              <td data-label="Second Box" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e567 ">
                <p style="margin-bottom:0;">[Root&lt;Parent1&lt;Parent2...&lt;Product]</p>
              </td>

              <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e573 ">
                <p style="margin-bottom:0;">Create as many paths as needed to specify the context in which you want the child product in a bundle to be priced. See the example below.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="First Box" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e561 ">
                <p style="margin-bottom:0;">RangeFields</p>
              </td>

              <td data-label="Second Box" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e567 ">
                <p style="margin-bottom:0;">[API field names on Order Product, Quote Product or Opportunity Product]</p>
              </td>

              <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e573 ">
                <p style="margin-bottom:0;">Range fields must be of data type Number. Multiple values must be separated by semi-colons.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="First Box" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e561 ">
                <p style="margin-bottom:0;">RangeAttributes</p>
              </td>

              <td data-label="Second Box" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e567 ">
                <p style="margin-bottom:0;">[Product attribute names]</p>
              </td>

              <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d242082e573 ">
                <p style="margin-bottom:0;">Separate multiple values using semi-colons.</p>
              </td>

            </tr>
          </tbody>
        </table>

### Target Products Within a Bundle Using Target Path

If you want to price a product differently based upon the bundle it is in, pass the target product and path using a parameter in the pricing plan step. The target path must be formatted as follows:

\[root product name\]<\[parent1 product name\]<\[parent2 product name\]\[...\]<\[product name\]

For example,

Back to School Student Offer<Home Internet Solution<DSL Service

![Parameter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/source_target_path_parameters.jpg)

You can have multiple path parameters. Each path named in the first box in the parameter dialog must be listed in your SourceTargetAttributePricingMatrix in the **Target Product Name** column for the appropriate product configuration. For more information on how to enter this data in your matrix, see [Source Target Attribute-Based Pricing](https://help.salesforce.com/s/articleView?id=ind.comms_setting_up_sourcetargetattributepricingmatrix.htm&release=264.0.0&type=5 "SourceTargetAttributePricingMatrix enables you to implement attribute-based pricing based on source and target products. Using this approach, you can adjust pricing for one product based upon the attributes of another product. You can also use a parameter on the pricing plan step to specify the path to specific products in a bundle.").

### Range Parameters for Attribute Pricing

To use range attribute pricing, create RangeFields and RangeAttributes parameters as shown below. Multiple fields and attributes must be separated by semi-colons. The corresponding fields and attributes listed must match those in your calculation matrix.

![Parameters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/range_parameters.jpg)