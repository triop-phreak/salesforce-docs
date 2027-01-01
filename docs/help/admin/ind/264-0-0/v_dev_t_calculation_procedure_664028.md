---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6539c9a530d34ac997250451376cc0c2696b45b2e8f440b2a1b4802a417b7866
title: Calculation Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_calculation_procedure_664028.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_calculation_procedure_664028.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 027044c84299ad121b542e2baac13adc7bef155cea65332dc6ba786122614256
description: The Calculation Procedure API is an end point to get the calculation procedure result based on one set of data.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Calculation Procedure

The Calculation Procedure API is an end point to get the calculation procedure result based on one set of data.

```
GET /v1/calculate/{configname}?d1={d1}&d2={d2}&d3={d3}&effectiveDate={datetime}
```

This API requires that the calculation procedure and matrices are already configured in the Vlocity system. The `configName` parameter is required to connect to the right procedure. The `effectiveDate` parameter is optional; the user can pass in a future date to get results from a future version of the procedure and matrices. If `effectiveDate` is not passed in, the app uses the current time to get the correct procedure and matrices version. All required input data must be passed in to get the correct results. Currently, users can only get the result for one set of data, not a list of data. If an ID is passed in, the same ID is echoed back in the result. If an ID is not passed in, `ID:input` is passed back.

**Package**

- Communication (vlocity\_cmt)
- Vlocity Health (vlocity\_ins)
- Insurance (vlocity\_ins)
- Government (vlocity\_ps)

**Version**

v1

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343804e100">
            <p style="margin-bottom:0;">Parameter</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343804e106">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343804e112">
            <p style="margin-bottom:0;">Optional</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343804e118">
            <p style="margin-bottom:0;">Example</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d343804e100 ">
            <p style="margin-bottom:0;">configName</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d343804e106 ">
            <p style="margin-bottom:0;">Calculation procedure name</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d343804e112 ">
            <p style="margin-bottom:0;">Required</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d343804e118 ">
            <p style="margin-bottom:0;">PolicyRate</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d343804e100 ">
            <p style="margin-bottom:0;">effectiveDate</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d343804e106 ">
            <p style="margin-bottom:0;">Effective date to get the right version of the calculation procedure
              and matrix</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d343804e112 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d343804e118 ">
            <p>effectiveDate=2015-05-06+23:09:10</p>
            <p style="margin-bottom:0;">Must be in format
              yyyy-mm-dd
              HH:MM:SS</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d343804e100 ">
            <p style="margin-bottom:0;">any value</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d343804e106 ">
            <p style="margin-bottom:0;">Any variable or dimension required to retrieve the result</p>
          </td>

          <td data-label="Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d343804e112 ">
            <p style="margin-bottom:0;">Optional</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d343804e118 ">
            <p style="margin-bottom:0;">Age=30&amp;Region=CA&amp;Smoker=false</p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343804e230">
            <p style="margin-bottom:0;">Response Format</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d343804e236">
            <p style="margin-bottom:0;">JSON</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Response Format" class="slds-cell-wrap" style="vertical-align:top;" headers="d343804e230 ">
            <p style="margin-bottom:0;">Resource URL</p>
          </td>

          <td data-label="JSON" class="slds-cell-wrap" style="vertical-align:top;" headers="d343804e236 ">
            <p>GET
              /services/apexrest/{namespace}/v1/calculate/{configname}?d1={d1}&amp;d2={d2}&amp;d3={d3}&amp;</p>
            <p style="margin-bottom:0;">effectiveDate={yyyy}-{mm}-{dd}
              {HH}:{MM}:{SS}</p>
          </td>

        </tr>
      </tbody>
    </table>

**Example Request**

```
GET
/services/apexrest/vlocity_cmt/v1/calculate/PolicyRate?Age=30&Gender=female&effectiveDate=2016-01-06+23:09:10
```

**Example Result**

```
{
   "output": [{
      "calculationResults": [{
         "Total": 20,
         "Age__Rate": 20,
         "ID": "input"
      }],
      "aggregationResults": null
   }]
}
```