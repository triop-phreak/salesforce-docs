---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 644f17808e5a303ca5ad1891983ce22000147e5ad5e2d51a38872ed5b30d6ca9
title: Response Action Properties for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_response_action_properties_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_response_action_properties_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16b765c46de79357d4c6d215725102cf01544bf92157d308816d0072b10f35dd
description: For the managed package runtime, these properties are unique to or function in a unique manner in Response Actions. The Response Action ends an Integration Procedure and returns data to the entity that called it.
products:
  - Omnistudio
release: "264"
---
# Response Action Properties for Integration Procedures (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in Response Actions. The Response Action ends an Integration Procedure and returns data to the entity that called it.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354846e46">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d354846e52">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d354846e46 ">
            <p style="margin-bottom:0;">Additional Output</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d354846e52 ">
            <p>Key/value pairs to add to data JSON. Can merge other data. To specify a level below the top level for a key/value pair, use a colon-delimited path in the Key field. For example:</p>
            <p>Key Field: <code>Key1:Key2</code></p>
            <p>Resulting JSON:</p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
  "Key1":
  { 
    "Key2": "Value"
  }
}</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d354846e46 ">
            <p style="margin-bottom:0;">Return Only Additional Output</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d354846e52 ">
            <p style="margin-bottom:0;">Enable to discard data other than the key/value pairs defined as additional output. If you enable this option, disable Return Full Data JSON.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d354846e46 ">
            <p style="margin-bottom:0;">Return Full Data JSON</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d354846e52 ">
            <p style="margin-bottom:0;">Enable to return entire data JSON. If you enable this option, disable Return Only Additional Output.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d354846e46 ">
            <p style="margin-bottom:0;">Response Headers</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d354846e52 ">
            <p style="margin-bottom:0;">To add data to the response header, add key/value pairs to this property. To override the HTTP status code returned in the header, create a key named StatusCode and assign it a <a href="https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/errorcodes.htm" target="_blank">valid HTTP response</a> value.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d354846e46 ">
            <p style="margin-bottom:0;">Execution Conditional Formula</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d354846e52 ">
            <p style="margin-bottom:0;">Ends the Integration Procedure only if the specified condition is true.</p>
          </td>

        </tr>
      </tbody>
    </table>