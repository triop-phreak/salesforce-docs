---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd08730ac455aca2a90802387b2a882820c4775252335e241f1517e0f6a58785
title: Get Objects by Attribute
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_objects_by_attribute_664364.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_objects_by_attribute_664364.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b19dd75d648c1de38766a2b30a16042514b436421a82924c83aa0133c7b0da6
description: Get all objects for an attribute by specifying the attribute code.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Objects by Attribute

Get all objects for an attribute by specifying the attribute code.

```
GET /v1/segment/objects/{segment code}?type={type}
```

Given an attribute code, this API returns all objects—Contact, Account, and so on—that have been tagged with this attribute. It includes an optional object type filter on the results to return only that object type.

**Packages**

- Communication (vlocity\_cmt)
- Vlocity Health (vlocity\_ins)
- Insurance (vlocity\_ins)
- Government (vlocity\_ps)

**Parameters**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126779e79">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126779e85">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126779e91">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126779e97">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d126779e79 ">
            <p style="margin-bottom:0;">SegmentCode</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d126779e85 ">
            <p style="margin-bottom:0;">Attribute code</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d126779e91 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d126779e97 ">
            <p style="margin-bottom:0;">
              <code>ATTRIBUTE-255</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d126779e79 ">
            <p style="margin-bottom:0;">Type</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d126779e85 ">
            <p style="margin-bottom:0;">Object type</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d126779e91 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d126779e97 ">
            <p style="margin-bottom:0;">
              <code>Account</code>,
              <code>Contact</code>
            </p>
          </td>

        </tr>
      </tbody>
    </table>

**Resource Information**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126779e188">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d126779e194">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d126779e188 ">
            <p style="margin-bottom:0;">Resource
              URLs</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d126779e194 ">
            <p style="margin-bottom:0;">services/apexrest/{namespace}/v1/segment/objects/{segment
              code}</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
GET 
/services/apexrest/vlocity_cmt/v1/segment/objects/SEGMENT-10
```

**Example Result**

```
{
   "segment": "SEGMENT-10",
   "objects": [
      "701o0000000LoyKAAS",
      "003o0000006VAIjAAO",
      "003o00000057pL1AAI",
      "003o00000057pM7AAI",
      "003o00000057pKzAAI",
       "003o0000006VvpDAAS"
   ]
}
```