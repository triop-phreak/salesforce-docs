---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 387832e88faa052b8ce1f54b78a0377962eb9c62296fb981d9b898431ce539d6
title: Multiple Rating Procedures per Product or Multiple Specs at Any Level for repriceProduct
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_repriceproduct_multi_rating_procs_per_product_or_multi_specs_at_any_level.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_repriceproduct_multi_rating_procs_per_product_or_multi_specs_at_any_level.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7de76f433c3fb5bf2e77af5c280ac944f533f26fee8962ad30674c8764465397
description: Format InsProductService:repriceProduct userInputs for products that use multiple rating procedures in the product hierarchy or multiple child specs in any level of the hierarchy.
products:
  - Insurance
release: "264"
---
# Multiple Rating Procedures per Product or Multiple Specs at Any Level for repriceProduct

Format `InsProductService:repriceProduct userInputs` for products that use multiple rating procedures in the product hierarchy or multiple child specs in any level of the hierarchy.

For example, a commercial product that uses unique rating procedures for Location, Building, and Infrastructure has multiple rating procedures in the product hierarchy.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Products configured before Winter '23 release 240.22 can have multiple child specs in a given level of the hierarchy, no grandchild specs, and only one rating procedure at the root level. For these products, use the same `userInputs` format as you did in earlier releases. See [One Rating Procedure per Product for repriceProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_repriceproduct_one_rating_procedure_per_product.htm&release=264.0.0&type=5 "Format InsProductService:repriceProduct userInputs for products that use a single rating procedure per root product.").

![Diagram of a product structure with rating procedures at two insured item levels](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/d/diagram_getratedproducts_commercial.png)

A Home Insurance product with more than one piece of art and jewelry insured at a given property has multiple child specs in a single level of the product hierarchy.

![Diagram of a product structure with two insured item specs at the lowest level of the hierarchy](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/d/diagram_getratedproducts_home.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

To rate products that use a single rating procedure per root product, you format input JSON differently. To prevent errors, run the service with only one type of userInputs format at a time. See [One Rating Procedure per Product for repriceProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_repriceproduct_one_rating_procedure_per_product.htm&release=264.0.0&type=5 "Format InsProductService:repriceProduct userInputs for products that use a single rating procedure per root product.").

`InsProductService: repriceProduct` looks for a `userInputs` key in the input JSON. Products with ratings at the insured item level have one `userInputs` for each insured item instance, and one separate `userInputs` for the root instance and its coverages.

In the unique `userInputs` with insured item-level details:

- For the insured items related directly to the root product, set `parentInstanceKey` to the product code of the root product.
- For lower-level insured items, set `parentInstanceKey` to the `instanceKey` value of the parent. For example, at a Location called 1 Market Street, there's a Building called Building 100. The `parentInstanceKey` value in `userInputs` for Building 100 is 1 Market Street (`'parentInstanceKey' => '1 Market Street'`).
- Set `instanceKey` to the `instanceKey` value of the insured item. For example, the `instanceKey` value in userInputs for "Building 100" is "Building 100" ('BUILDING.instanceKey' => 'Building 100').
- Include the insured item instance's coverages.

In the separate single `userInputs` with root-level details:

- Set `instanceKey` to the root product's product code.
- Include root-level coverages.

For example, a Traveler Insurance product (TRAVEL\_ROOT) covers a TRAVELER (Insured Party), LUGGAGE (Insured Item), and VALUABLES (Insured Item). The root product has accident coverage (TRAVEL\_ACCIDENT), and the child products each have their own coverage (TRAVELER\_HEALTH, LUGGAGE\_LOSS and VALUABLES\_THEFT).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d336012e239">Sample Input JSON</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Sample Input JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d336012e239 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
'TRAVEL_ROOT.instanceKey' =&gt; 'TRAVEL_ROOT',
'parentInstanceKey' =&gt; '',
'TRAVEL_ACCIDENT.FaceAmount' =&gt; 3000
}</code></pre>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d336012e239 ">
            <p style="margin-bottom:0;"><code>userInputs</code> for the root product specify the <code>instanceKey</code> <kbd>TRAVEL_ROOT</kbd> and the root-level <kbd>TRAVEL_ACCIDENT</kbd> coverage.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Sample Input JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d336012e239 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
'TRAVELER.persName' =&gt; 'John Smith',
'TRAVELER.persIncome' =&gt; 100000,
'TRAVELER.instanceKey' =&gt; John Smith',
'parentInstanceKey' =&gt; 'TRAVEL_ROOT',
'TRAVELER_HEALTH.CoInsurance' =&gt; 0.2
},
</code></pre>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d336012e239 ">
            <p style="margin-bottom:0;"><code>userInputs</code> for the child instance <kbd>'John Smith'</kbd> specify the <code>instanceKey</code> <kbd>'John Smith'</kbd>, the <code>parentInstanceKey</code> <kbd>TRAVEL_ROOT</kbd>, and the child-level <kbd>TRAVELER_HEALTH</kbd> coverage.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Sample Input JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d336012e239 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
'LUGGAGE.valuableName' =&gt; 'Suitcase',
'LUGGAGE.valuableValue' =&gt; 400,
'LUGGAGE_LOSS.ded_limit_Limit' =&gt; 400,
'LUGGAGE.instanceKey' =&gt; 'Suitcase',
'parentInstanceKey' =&gt; 'John Smith'
},
</code></pre>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d336012e239 ">
            <p style="margin-bottom:0;"><code>userInputs</code> for the child instance <kbd>'Suitcase'</kbd> specify the <code>instanceKey</code> <kbd>'Suitcase'</kbd>, the <code>parentInstanceKey</code> <kbd>'John Smith'</kbd>, and the child-level <kbd>LUGGAGE_LOSS</kbd> coverage.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Sample Input JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d336012e239 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-json">{
'VALUABLES.valuableName' =&gt; 'iPad',
'VALUABLES.valuableValue' =&gt; 600,
'VALUABLES_THEFT.ded_limit_Limit' =&gt; 400,
'VALUABLES.instanceKey' =&gt; 'iPad',
'parentInstanceKey' =&gt; 'John Smith'
}
</code></pre>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d336012e239 ">
            <p style="margin-bottom:0;"><code>userInputs</code> for child instance <kbd>'iPad'</kbd> specify the <code>instanceKey</code> <kbd>'iPad'</kbd>, the <code>parentInstanceKey</code> <kbd>'John Smith'</kbd>, and the child-level <kbd>VALUABLES_THEFT</kbd> coverage.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Diagram of a product structure with coverages at the root level and at multiple insured item levels](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/d/diagram_traveler_luggage_valuables.png)