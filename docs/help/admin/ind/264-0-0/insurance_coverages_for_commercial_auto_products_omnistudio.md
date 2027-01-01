---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d89aa5641aa3392f9507a21ab67eedf960c0d9772ed502f5e9c8ac294370608
title: Coverages for Commercial Auto Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_coverages_for_commercial_auto_products_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_coverages_for_commercial_auto_products_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b4841726573367abe5b3467ac6ad6b8f67d59e85bdab30af37f608648b0a020
description: Coverage specs define the required and optional coverages on an insurance product. On the Product page, the Product Record Type at the top left of the page = Coverage Spec.
products:
  - Insurance
release: "264"
---
# Coverages for Commercial Auto Products

Coverage specs define the required and optional coverages on an insurance product. On the Product page, the Product Record Type at the top left of the page = Coverage Spec.

The Commercial Auto product model contains the following coverage specs:

To learn more about coverage specs, see [Child Specs for Root Products](https://help.salesforce.com/s/articleView?id=ind.insurance_child_specs_for_root_products.htm&release=264.0.0&type=5 "Child specs are key building blocks for your product models. They're components of the root product specs that Insurance rates, quotes, sells, and administers for your customers.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202017e51">
              <p style="margin-bottom:0;">Coverage Spec Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202017e57">
              <p style="margin-bottom:0;">Product Code</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202017e63">
              <p style="margin-bottom:0;">Configuration</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202017e51 ">
              <p style="margin-bottom:0;">Collision</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d202017e57 ">
              <p style="margin-bottom:0;">autoCollision</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d202017e63 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Collision Deductible</samp>
                power attribute, configured with <strong class="uicontrol">Currency
                  Dropdown</strong> values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202017e51 ">
              <p style="margin-bottom:0;">Comprehensive</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d202017e57 ">
              <p style="margin-bottom:0;">autoComp</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d202017e63 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Comp Deductible</samp> power
                attribute, configured with <strong class="uicontrol">Currency
                  Dropdown</strong> values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202017e51 ">
              <p style="margin-bottom:0;">Medical Payments</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d202017e57 ">
              <p style="margin-bottom:0;">autoMedical</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d202017e63 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">Med Pay Person Limit</samp>
                power attribute, configured with <strong class="uicontrol">Currency
                  Dropdown</strong> values.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202017e51 ">
              <p style="margin-bottom:0;">Uninsured Motorist</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d202017e57 ">
              <p style="margin-bottom:0;">autoUM</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d202017e63 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">UM Limit</samp> power
                attribute, configured as a <strong class="uicontrol">Picklist
                  Dropdown</strong>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Coverage Spec Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d202017e51 ">
              <p style="margin-bottom:0;">Bodily Injury &amp; Property Damage</p>
            </td>

            <td data-label="Product Code" class="slds-cell-wrap" style="vertical-align:top;" headers="d202017e57 ">
              <p style="margin-bottom:0;">autoBIPD</p>
            </td>

            <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d202017e63 ">
              <p style="margin-bottom:0;">Contains the <samp class="parmname">BIPD Limit</samp> power
                attribute, set up as a <strong class="uicontrol">Multivalue
                  Picklist</strong> with a list of split-limit
                values.</p>
            </td>

          </tr>
        </tbody>
      </table>