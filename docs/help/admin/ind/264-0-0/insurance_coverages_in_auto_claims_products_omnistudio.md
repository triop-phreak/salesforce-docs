---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01d731231ba063cba6d1384de764625371c4850be7b364a2df712d0c1072dcf3
title: Coverages in Auto Claims Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_coverages_in_auto_claims_products_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_coverages_in_auto_claims_products_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d30be40cdaae5c979b0dcafe6bc20ee2a496487dda52f07b04173a0c9728cab8
description: Coverage specs define the coverages that can be handled by this claim product. On the Product page, the Product Record Type at the top left of the page = Coverage Spec.
products:
  - Insurance
release: "264"
---
# Coverages in Auto Claims Products

Coverage specs define the coverages that can be handled by this claim product. On the Product page, the Product Record Type at the top left of the page = Coverage Spec.

All the coverage specs on the Auto Claims product model are the same as those on the Auto Claims Product Model as explained earlier.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301663e38">
            <p style="margin-bottom:0;">Coverage Spec Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301663e44">
            <p style="margin-bottom:0;">Product Code</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d301663e50">
            <p style="margin-bottom:0;">Configuration</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e38 ">
            <p style="margin-bottom:0;">Collision</p>
          </td>

          <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e44 ">
            <p style="margin-bottom:0;">autoCollision</p>
          </td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e50 ">
            <p style="margin-bottom:0;">Contains the <samp class="parmname">Collision Deductible</samp> power
              attribute, configured with <strong class="uicontrol">Currency
                Dropdown</strong> values.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e38 ">
            <p style="margin-bottom:0;">Comprehensive</p>
          </td>

          <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e44 ">
            <p style="margin-bottom:0;">autoComp</p>
          </td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e50 ">
            <p style="margin-bottom:0;">Contains the <samp class="parmname">Comp Deductible</samp> power
              attribute, configured with <strong class="uicontrol">Currency
                Dropdown</strong> values.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e38 ">
            <p style="margin-bottom:0;">Medical Payments</p>
          </td>

          <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e44 ">
            <p style="margin-bottom:0;">autoMedical</p>
          </td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e50 ">
            <p style="margin-bottom:0;">Contains the <samp class="parmname">Med Pay Person Limit</samp> power
              attribute, configured with <strong class="uicontrol">Currency
                Dropdown</strong> values.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e38 ">
            <p style="margin-bottom:0;">Uninsured Motorist</p>
          </td>

          <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e44 ">
            <p style="margin-bottom:0;">autoUM</p>
          </td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e50 ">
            <p style="margin-bottom:0;">Contains the <samp class="parmname">UM Limit</samp> power attribute,
              configured as a <strong class="uicontrol">Picklist
                Dropdown</strong>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e38 ">
            <p style="margin-bottom:0;">Rental Car</p>
          </td>

          <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e44 ">
            <p style="margin-bottom:0;">autoRental</p>
          </td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e50 ">
            <p>Contains the <samp class="parmname">Rental Limit</samp> power
              attribute with a <strong class="uicontrol">Currency</strong> value set
              to 2000.</p>
            <p style="margin-bottom:0;">Contains the <samp class="parmname">Number of Days</samp> power
              attribute with a <strong class="uicontrol">Number</strong> value set
              to 30.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e38 ">
            <p style="margin-bottom:0;">Bodily Injury &amp; Property Damage</p>
          </td>

          <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e44 ">
            <p style="margin-bottom:0;">autoBIPD</p>
          </td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d301663e50 ">
            <p style="margin-bottom:0;">Contains the <samp class="parmname">BIPD Limit</samp> power
              attribute, set up as a <strong class="uicontrol">Multivalue
                Picklist</strong> with a list of split-limit
              values.</p>
          </td>

        </tr>
      </tbody>
    </table>