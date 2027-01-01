---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c102cf299da08f209a4d10d9492e9408dc2b27f016ecff3baa22e12473b2a2ca
title: Get Data Based on ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_data_based_on_id_666129.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_data_based_on_id_666129.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bef7330ebd5e972964b3d3e53fd19d0bdc94ce1114b94d033f403c42e7542410
description: Get data from extraction based on the ID that is passed in.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Data Based on ID

Get data from extraction based on the ID that is passed in.

```
GET /v2/DataRaptor/{bundle_name}/{ID}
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22129e59">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22129e64">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22129e69">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22129e74">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d22129e59 ">
            <p style="margin-bottom:0;">BundleName</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22129e64 ">
            <p style="margin-bottom:0;">Omnistudio Data Mapper bundle name</p>
          </td>
          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d22129e69 ">
            <p style="margin-bottom:0;">Required</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d22129e74 ">
            <p style="margin-bottom:0;">
              <code>Open%20Cases</code>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d22129e59 ">
            <p style="margin-bottom:0;">Id</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22129e64 ">
            <p style="margin-bottom:0;">String passed in</p>
          </td>
          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d22129e69 ">
            <p style="margin-bottom:0;">Required</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d22129e74 ">
            <p style="margin-bottom:0;">
              <code>a10o00000022xVE</code>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22129e139">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22129e144">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d22129e139 ">
            <p style="margin-bottom:0;">Request
              URL</p>
          </td>
          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d22129e144 ">
            <p style="margin-bottom:0;">
              <code>/services/apexrest/{namespace}/v2/DataRaptor/{bundle_name}/{ID}</code>
            </p>
          </td>
        </tr>
      </tbody>
    </table>

**EXAMPLE REQUEST**

```
GET  
/services/apexrest/vlocity_cmt/v2/DataRaptor/OpenCases/a10o00000022xVE
```

**EXAMPLE RESULT**

```
{
   "Contact": {
      "Contact Name": "Dennis Reynolds",
      "Case Information": [
      {
         "Title": "This is the subject of Case #1"
      },
      {
         "Title": "This is the subject of Case #2"
      },
      {
         "Title": "This is the subject of Case #3"
      }
      ]
   }
}
```