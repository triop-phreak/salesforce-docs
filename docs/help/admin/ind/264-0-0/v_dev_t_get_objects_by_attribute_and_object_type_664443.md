---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cd1116d57701c201013c6087d38776c376a5d2f7d488c2366d263d32075a085
title: Get Objects by Attribute and Object Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_objects_by_attribute_and_object_type_664443.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_objects_by_attribute_and_object_type_664443.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc96f9d92c24eab900e296cb2e7d83061acfc07d491fe0a31a1b08ba62fcbf77
description: Get all objects for a given attribute and object type.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Objects by Attribute and Object Type

Get all objects for a given attribute and object type.

```
GET /v1/segment/objects/{segment code}/count?type={type}
```

**Description**

This API is used in the same manner as GET /segment/interests/{ObjectType}?ID={ID1},{ID2},{ID3}. It includes an optional object type filter on the results to return only that object type. This service goes through all objects in the ProfileSegmentAssignment object and filters by type, if provided.

**Package**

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d303265e85">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d303265e91">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d303265e97">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d303265e103">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d303265e85 ">
            <p style="margin-bottom:0;">SegmentCode</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d303265e91 ">
            <p style="margin-bottom:0;">Segment code, uniquely generated per
              segment</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d303265e97 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d303265e103 ">
            <p style="margin-bottom:0;">
              <code>ATTRIBUTE-255</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d303265e85 ">
            <p style="margin-bottom:0;">Type</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d303265e91 ">
            <p style="margin-bottom:0;">Object type, which is the same as the subject
              type</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d303265e97 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d303265e103 ">
            <p style="margin-bottom:0;">
              <code>Account</code>,
              <code>Contact</code>
            </p>
          </td>

        </tr>
      </tbody>
    </table>

**Resource information**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d303265e194">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d303265e200">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d303265e194 ">
            <p style="margin-bottom:0;">Resource
              URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d303265e200 ">
            <p style="margin-bottom:0;">services/apexrest/{namespace}/v1/segment/objects/{segment
              code}/count?type={type}</p>
          </td>

        </tr>
      </tbody>
    </table>

**EXAMPLE REQUEST**

```
GET 
/services/apexrest/vlocity_cmt/v1/segment/objects/ATTRIBUTE-255/count?type=Contact
```

**EXAMPLE RESULT**

```
{
   "count": "3",
   "objectName": "Contact",
   "segment": "ATTRIBUTE-255"
}
```