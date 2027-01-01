---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16dfc5ef009bb7c9d3d14c5bd7c6f133913d700b265c4515fb68ca5bd2dcdef6
title: Get Interest Attribute Count
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_interest_attribute_count_664202.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_interest_attribute_count_664202.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51abaf02ce5185794acfd81946fc57af8dc07a6fd8064acdecb4606e935af91b
description: Get a count of uniquely tagged objects, such as Accounts or Contacts, for another object, such as a content document or Product.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Interest Attribute Count

Get a count of uniquely tagged objects, such as Accounts or Contacts, for another object, such as a content document or Product.

```
GET /v1/segment/interests/{object type}/count?ID={ID1}, {ID2}, {ID3}
```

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210835e75">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210835e81">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210835e87">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210835e93">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d210835e75 ">
            <p style="margin-bottom:0;">ObjectType</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d210835e81 ">
            <p style="margin-bottom:0;">Object type</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d210835e87 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d210835e93 ">
            <p style="margin-bottom:0;">
              <code>Account</code>,
              <code>Contact</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d210835e75 ">
            <p style="margin-bottom:0;">ID</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d210835e81 ">
            <p style="margin-bottom:0;">Tagged object IDs</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d210835e87 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d210835e93 ">
            <p style="margin-bottom:0;">
              <code>objectId</code>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210835e185">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d210835e191">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d210835e185 ">
            <p style="margin-bottom:0;">Resource
              URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d210835e191 ">
            <p style="margin-bottom:0;">services/apexrest/{namespace}/v1/segment/interests/{object
              type}/count?ID={ID1},
              {ID2},
              {ID3}</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
GET 
/services/apexrest/vlocity_cmt/v1/segment/interests/Contact/count?ID=0681a000000D8fPAAS
```

**Example Response**

```
{
   "0681a000000D8fPAAS":"8"
}
```