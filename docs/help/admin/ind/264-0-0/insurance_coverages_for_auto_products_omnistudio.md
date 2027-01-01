---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a71d9114a234c97c6111d2a6af09125bb6ec42a441b53b9fe3f9846103ddda5
title: Coverages for Auto Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_coverages_for_auto_products_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_coverages_for_auto_products_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44da09cd789fa1ce4214a62226a1a499a69cac75e1173466c90e6a66b060b7ec
description: Coverage specs define the required and optional coverages on an insurance product. On the Product page, the Product Record Type at the top left of the page = Coverage Spec.
products:
  - Insurance
release: "264"
---
# Coverages for Auto Products

Coverage specs define the required and optional coverages on an insurance product. On the Product page, the Product Record Type at the top left of the page = Coverage Spec.

The auto product model contains the following coverage specs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134257e40">
              <p style="margin-bottom:0;">Coverage Spec Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134257e46">
              <p style="margin-bottom:0;">Product Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134257e52">
              <p style="margin-bottom:0;">Configuration</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e40 ">
              <p style="margin-bottom:0;">Collision</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e46 ">
              <p style="margin-bottom:0;">autoCollision</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e52 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Collision Deductible</samp> power
                attribute, configured with <strong class="uicontrol">Currency
                  Dropdown</strong> values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e40 ">
              <p style="margin-bottom:0;">Comprehensive</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e46 ">
              <p style="margin-bottom:0;">autoComp</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e52 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Comp Deductible</samp> power
                attribute, configured with <strong class="uicontrol">Currency
                  Dropdown</strong> values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e40 ">
              <p style="margin-bottom:0;">Medical Payments</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e46 ">
              <p style="margin-bottom:0;">autoMedical</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e52 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Med Pay Person Limit</samp> power
                attribute, configured with <strong class="uicontrol">Currency
                  Dropdown</strong> values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e40 ">
              <p style="margin-bottom:0;">Uninsured Motorist</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e46 ">
              <p style="margin-bottom:0;">autoUM</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e52 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">UM Limit</samp> power attribute,
                configured as a <strong class="uicontrol">Picklist
                  Dropdown</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e40 ">
              <p style="margin-bottom:0;">Rental Car</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e46 ">
              <p style="margin-bottom:0;">autoRental</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e52 ">
              <p>Contains the <samp class="parmname">Rental Limit</samp> power
                attribute with a <strong class="uicontrol">Currency</strong> value set
                to 2000.</p>
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Number of Days</samp> power
                attribute with a <strong class="uicontrol">Number</strong> value set
                to 30.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e40 ">
              <p style="margin-bottom:0;">Bodily Injury &amp; Property Damage</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e46 ">
              <p style="margin-bottom:0;">autoBIPD</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d134257e52 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">BIPD Limit</samp> power
                attribute, set up as a <strong class="uicontrol">Multivalue
                  Picklist</strong> with a list of split-limit
                values.</p>
            </td>

          </tr>
        </tbody>
      </table>

To learn more about coverage specs, see [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.")