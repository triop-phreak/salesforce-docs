---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 633ac1fd657fabf1e733f8a8a53e24a7fc9d3d07b146f9e09d291a1a961e6320
title: Post Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_post_data_666283.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_post_data_666283.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88fce46c7a2d505e4ec20aacee17c1201dc6a157b827563aa865e34012e13d08
description: Post JSON data to an Omnistudio Data Mapper.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Post Data

Post JSON data to an Omnistudio Data Mapper.

```
POST /v2/DataRaptor/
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d341312e59">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d341312e64">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d341312e69">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d341312e74">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e59 ">
            <p style="margin-bottom:0;">bundleName</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e64 ">
            <p style="margin-bottom:0;">Data Mapper bundle name</p>
          </td>
          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e69 ">
            <p style="margin-bottom:0;">Required</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e74 ">
            <p style="margin-bottom:0;">
              <code>Create Account</code>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e59 ">
            <p style="margin-bottom:0;">objectList</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e64 ">
            <p style="margin-bottom:0;">JSON object data to process</p>
          </td>
          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e69 ">
            <p style="margin-bottom:0;">Required</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e74 ">
            <p style="margin-bottom:0;">
              <code>Agency Information</code>
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e59 ">
            <p style="margin-bottom:0;">filesMap</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e64 ">
            <p style="margin-bottom:0;">Map of keys to base64 encoded files</p>
          </td>
          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e69 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e74 ">
            <p style="margin-bottom:0;">See Example Request</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e59 ">
            <p style="margin-bottom:0;">bulkUpload</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e64 ">
            <p style="margin-bottom:0;">Indicates whether this should use Batch
              Apex.</p>
          </td>
          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e69 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e74 ">
            <p style="margin-bottom:0;">
              <code>true</code>/<code>false</code>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d341312e187">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d341312e192">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e187 ">
            <p style="margin-bottom:0;">Request
              URL</p>
          </td>
          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d341312e192 ">
            <p style="margin-bottom:0;">/services/apexrest/{namespace}/v2/DataRaptor/</p>
          </td>
        </tr>
      </tbody>
    </table>

**Example Request**

```
POST  
/services/apexrest/vlocity_cmt/v2/DataRaptor/

POST Data
{
  "bundleName": "AccountUpload",
  "objectList": {
    "Agency Information": {
      "Agency Name": "Vlocity",
      "Agency Address": "50 Fremont",
      "Agency City": "San Francisco",
      "Agency State": "CA",
      "Agency Zip": "94110"
    }
  },
  "filesMap": {
    "8ed0c4a1-1f41-47b9-ab97-b7f531babc2b": "data:text/javascript;base64,${BASE64STRING}"
  },
  "bulkUpload": false
}
```

**Example Response**

```
{
   "createdObjectsByOrder": {
    "Open Account": {
     "1": [
     "a10o00000022xVEAAY"
     ]
    }
   },
   >"createdObjectsByType": {
    "Open Account": {
     "Account": [
      "a10o00000022xVEAAY"
     ]
    }
   },
   "errors": {},
   "returnResultsData": []
}
```