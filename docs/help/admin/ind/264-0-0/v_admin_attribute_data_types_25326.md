---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8ed82541feb823630f8e95e5d04820679f5e357c21194dca6317cf5f7f6794b
title: Attribute Data Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_attribute_data_types_25326.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_attribute_data_types_25326.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fbe3a057280a86b8dd5b1d9f23c9bcb3721edee0091f9e30e554bb0068da839
description: Vlocity uses different data types for attributes and picklists used in attributes.
products:
  - Communications Cloud
  - Media Cloud
  - Energy Utilities
release: "264"
---
# Attribute Data Types

Vlocity uses different data types for attributes and picklists used in attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Attribute Data Types">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77724e35">
            <p style="margin-bottom:0;">Data Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77724e41">
            <p style="margin-bottom:0;">Use to Display...</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e35 ">
            <p style="margin-bottom:0;">Text</p>
          </td>

          <td data-label="Use to Display..." class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e41 ">
            <p style="margin-bottom:0;">Alpha-numeric text</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e35 ">
            <p style="margin-bottom:0;">Percent</p>
          </td>

          <td data-label="Use to Display..." class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e41 ">
            <p style="margin-bottom:0;">Percentage value</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e35 ">
            <p style="margin-bottom:0;">Number</p>
          </td>

          <td data-label="Use to Display..." class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e41 ">
            <p style="margin-bottom:0;">Whole numbers</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e35 ">
            <p style="margin-bottom:0;">Checkbox</p>
          </td>

          <td data-label="Use to Display..." class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e41 ">
            <p style="margin-bottom:0;">True/False values</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Picklist Data Types">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77724e127">
            <p style="margin-bottom:0;">Data Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77724e133">
            <p style="margin-bottom:0;">Use to Display...</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e127 ">
            <p style="margin-bottom:0;">Text</p>
          </td>

          <td data-label="Use to Display..." class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e133 ">
            <p style="margin-bottom:0;">Alpha-numeric text</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e127 ">
            <p style="margin-bottom:0;">Number</p>
          </td>

          <td data-label="Use to Display..." class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e133 ">
            <p style="margin-bottom:0;">Whole numbers</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e127 ">
            <p style="margin-bottom:0;">Date</p>
          </td>

          <td data-label="Use to Display..." class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e133 ">
            <p>Date values (MM/dd/YYYY). </p>
            <p>Salesforce Industries converts your
              selected date value and appends 12 p.m. (midnight) to it. This gives you a time
              value. Salesforce Industries then converts this time value from the local time
              zone to GMT and stores the GMT time value as the value of the Date
              attribute.</p>
            <p style="margin-bottom:0;">Salesforce Industries returns the GMT time value in its
              APIs. The UI should convert the value to the correct Date value.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e127 ">
            <p style="margin-bottom:0;">Date/Time</p>
          </td>

          <td data-label="Use to Display..." class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e133 ">
            <p style="margin-bottom:0;">Date/Time values</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e127 ">
            <p style="margin-bottom:0;">Boolean</p>
          </td>

          <td data-label="Use to Display..." class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e133 ">
            <p style="margin-bottom:0;">True/False values</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e127 ">
            <p style="margin-bottom:0;">Currency</p>
          </td>

          <td data-label="Use to Display..." class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e133 ">
            <p style="margin-bottom:0;">Local currency symbol. Multi-currency is not supported.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e127 ">
            <p style="margin-bottom:0;">Picklist</p>
          </td>

          <td data-label="Use to Display..." class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e133 ">
            <p style="margin-bottom:0;">Drop-down list for single selection</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e127 ">
            <p style="margin-bottom:0;">Multi-Picklist</p>
          </td>

          <td data-label="Use to Display..." class="slds-cell-wrap" style="vertical-align:top;" headers="d77724e133 ">
            <p style="margin-bottom:0;">Drop-down list for multiple value selection</p>
          </td>

        </tr>
      </tbody>
    </table>

- **[Product Attributes in EPC](https://help.salesforce.com/s/articleView?id=ind.v_admin_product_attributes_in_epc.htm&release=264.0.0&type=5)**  
    Product attributes define product characteristics and can be categorized. You can use attributes to filter products. Pricing is based on product attributes.
- **[Profile Attributes](https://help.salesforce.com/s/articleView?id=ind.v_admin_profile_attributes_26254.htm&release=264.0.0&type=5)**  
    Attributes describe objects. Vlocity supports two types of attributes: profile attributes and product attributes. Profile attributes are like tags that provide more information about the entity in the profile. For example, you might have different customer tiers, or you want to note customer interests for future sales opportunities.
- **[Build Reports for Vlocity Attributes](https://help.salesforce.com/s/articleView?id=ind.v_admin_build_reports_for_vlocity_attributes_26718.htm&release=264.0.0&type=5)**  
    You can create and display reports on Vlocity Attributes. For example, to see what concerns are trending for your customers, you can display a chart of all attributes under the _Noted Concerns_ category.
- **[Common Attribute Assignment Fields for Reporting](https://help.salesforce.com/s/articleView?id=ind.v_admin_common_attribute_assignment_fields_for_reporting_26744.htm&release=264.0.0&type=5)**  
    These fields are located in the Attribute Assignment: Info and Attribute: General folders.