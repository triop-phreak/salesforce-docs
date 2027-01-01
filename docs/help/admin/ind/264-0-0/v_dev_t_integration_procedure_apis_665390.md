---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb43609e7ff5d64cd45c9035798aac9315b43206d7d3e25be1e3cf3e4603cc3f
title: Integration Procedure APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_integration_procedure_apis_665390.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_integration_procedure_apis_665390.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 239464e4785578ae27edaffd6ba64d0826f3c6edbe9a68b9c6cdfd6c624c9c38
description: Call the specified Integration Procedure. You can call an Integration Procedure using GET or POST. For a POST call, the POST body is sent to the Integration Procedure as the input, and HTTP headers are sent in the "options" JSON node.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Integration Procedure APIs

Call the specified Integration Procedure. You can call an Integration Procedure using GET or POST. For a POST call, the POST body is sent to the Integration Procedure as the input, and HTTP headers are sent in the "options" JSON node.

To specify the procedure to be called, specify its unique type/subtype combination separated by an underbar, as follows:

```
[GET | POST] /v1/integrationprocedure/{Type}_{SubType}
```

To provide input parameters to an Integration Procedure, specify them in the path or as named parameters. The following table shows the options for passing parameters.

All parts of the URL are case-sensitive.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d357999e44">
            <p style="margin-bottom:0;">URL Syntax</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d357999e50">
            <p style="margin-bottom:0;">Example</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d357999e56">
            <p style="margin-bottom:0;">Resulting JSON Input</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="URL Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d357999e44 ">
            <p>Default: parameter is passed in Id node.</p>
            <p style="margin-bottom:0;">GET
              /v1/integrationprocedure/{Type}_{SubType}/{Id}</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d357999e50 ">
            <p style="margin-bottom:0;">GET /v1/integrationprocedure/Create_Case/12345</p>
          </td>

          <td data-label="Resulting JSON Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d357999e56 ">
            <p>{</p>
            <p>"options": {</p>
            <p>"isDebug":
              "true"</p>
            <p>},</p>
            <p>"Id": "12345"</p>
            <p style="margin-bottom:0;">}</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="URL Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d357999e44 ">
            <p>Parameters specified in URL path are passed in nodes named
              "Path<em>n</em>".</p>
            <p style="margin-bottom:0;">POST
              /v1/integrationprocedure/{Type}_{SubType}/{Param1}/{Param2}/...</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d357999e50 ">
            <p style="margin-bottom:0;">POST
              /v1/integrationprocedure/Create_Case/myVal1/myVal2/myVal3</p>
          </td>

          <td data-label="Resulting JSON Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d357999e56 ">
            <p>{</p>
            <p>"options": {</p>
            <p>"Path3":
              "myVal3",</p>
            <p>"Path2": "myVal2",</p>
            <p>"Path1":
              "myVal1",</p>
            <p>"isDebug":
              "true"</p>
            <p>}</p>
            <p style="margin-bottom:0;">}</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="URL Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d357999e44 ">
            <p>Named parameters are passed in named nodes.</p>
            <p style="margin-bottom:0;">GET
              /v1/integrationprocedure/{Type}_{SubType}/&amp;${Param1}=${Val1}</p>
          </td>

          <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d357999e50 ">
            <p style="margin-bottom:0;">GET /v1/integrationprocedure/IP_Rest/?product=Apple</p>
          </td>

          <td data-label="Resulting JSON Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d357999e56 ">
            <p>{</p>
            <p>"options": {</p>
            <p>"isDebug":
              "true"</p>
            <p>},</p>
            <p>"product":
              "Apple"</p>
            <p style="margin-bottom:0;">}</p>
          </td>

        </tr>
      </tbody>
    </table>