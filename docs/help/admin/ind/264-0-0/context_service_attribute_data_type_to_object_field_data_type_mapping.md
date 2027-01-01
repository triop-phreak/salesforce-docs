---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86ea077241f79198c8a9868bd79a6d88424949c62c55c33621ad7a565e3ec6cc
title: Object Field Data Types Mapping to Attribute Data Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/context_service_attribute_data_type_to_object_field_data_type_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.context_service_attribute_data_type_to_object_field_data_type_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c63a02d63f032a15059ffd0e6b935cfcd6eea92bc52ec04adf094f15bafb5d3c
description: When you map nodes and attributes in a context definition to their source data using a mapping structure, you can map the fields only when the data type of the attribute matches with the supported data type of the object's field.
products:
  - Manufacturing
release: "264"
---
# Object Field Data Types Mapping to Attribute Data Types

When you map nodes and attributes in a context definition to their source data using a mapping structure, you can map the fields only when the data type of the attribute matches with the supported data type of the object's field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supported Object Field Data Types Mapping to Attribute Data Types">
        <caption>Supported Object Field Data Types Mapping to Attribute Data Types</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2902e77">Attribute's Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2902e80">Object Field's Data Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Attribute's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e77 ">String</td>

            <td data-label="Object Field's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e80 ">
              <p>String</p>
              <p>Textarea</p>
              <p>Email</p>
              <p>Phone</p>
              <p>Picklist</p>
              <p>Reference</p>
              <p>Time</p>
              <p>URL</p>
              <p>EncryptedText</p>
              <p>Address</p>
              <p>Combobox</p>
              <p style="margin-bottom:0;">MultiEnum</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e77 ">Date</td>

            <td data-label="Object Field's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e80 ">
              <p>DateTime</p>
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e77 ">Currency</td>

            <td data-label="Object Field's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e80 ">Currency</td>

          </tr>
          <tr class="">
            <td data-label="Attribute's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e77 ">Boolean</td>

            <td data-label="Object Field's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e80 ">Boolean</td>

          </tr>
          <tr class="">
            <td data-label="Attribute's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e77 ">Number</td>

            <td data-label="Object Field's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e80 ">
              <p>Int</p>
              <p>Number</p>
              <p>Double</p>
              <p style="margin-bottom:0;">Decimal</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e77 ">DateTime</td>

            <td data-label="Object Field's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e80 ">
              <p>DateTime</p>
              <p style="margin-bottom:0;">Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e77 ">Percent</td>

            <td data-label="Object Field's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e80 ">
              <p>Int</p>
              <p>Number</p>
              <p>Double</p>
              <p style="margin-bottom:0;">Percent</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Attribute's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e77 ">Reference</td>

            <td data-label="Object Field's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e80 ">Reference</td>

          </tr>
          <tr class="">
            <td data-label="Attribute's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e77 ">Picklist</td>

            <td data-label="Object Field's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e80 ">Picklist</td>

          </tr>
          <tr class="">
            <td data-label="Attribute's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e77 ">SelfReference</td>

            <td data-label="Object Field's Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2902e80 ">Reference</td>

          </tr>
        </tbody>
      </table>