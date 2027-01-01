---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91d61a9864feb9b64186d908f3ff942b546c4c0ed811fcec2f3ce0c20d6a2744
title: Get Data Based on Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_get_data_based_on_parameters_666204.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_get_data_based_on_parameters_666204.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41484e40114059fc33868c320cf50830bdf7a834d58935bcc388f74c502c52e9
description: Get data from extraction based on URL parameters.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Get Data Based on Parameters

Get data from extraction based on URL parameters.

```
GET /v2/DataRaptor/{bundle_name}/?{parameter1}={value1}&{parameter2}={value2}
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30372e59">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30372e64">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30372e69">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30372e74">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d30372e59 ">
            <p style="margin-bottom:0;">BundleName</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30372e64 ">
            <p style="margin-bottom:0;">The Omnistudio Data Mapper Bundle Name</p>
          </td>
          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d30372e69 ">
            <p style="margin-bottom:0;">Required</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30372e74 ">
            <p style="margin-bottom:0;">Open%20Cases</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d30372e59 ">
            <p style="margin-bottom:0;">URL Params</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30372e64 ">
            <p style="margin-bottom:0;">URL Parameters are converted into JSON and sent to
              the specified bundle.</p>
          </td>
          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d30372e69 ">
            <p style="margin-bottom:0;">Required</p>
          </td>
          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d30372e74 ">
            <p style="margin-bottom:0;">FirstName LastName</p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30372e133">
            <p style="margin-bottom:0;">Response
              Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30372e138">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d30372e133 ">
            <p style="margin-bottom:0;">Request
              URL</p>
          </td>
          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d30372e138 ">
            <p style="margin-bottom:0;">
              <code>/services/apexrest/{namespace}/v2/DataRaptor/{bundle_name}/?{parameter1}={value1}&amp;{parameter2}={value2}</code>
            </p>
          </td>
        </tr>
      </tbody>
    </table>

**EXAMPLE REQUEST**

```
GET  
/services/apexrest/vlocity_cmt/v2/DataRaptor/OpenCases/?FirstName=Dennis&LastName=Reynolds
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