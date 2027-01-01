---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec7445d0c5a181498a04553d967fa6d546a71520837d7ae12e14752f1defa1d8
title: Required Input and Output Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_transform_plugin_req_parameters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin_req_parameters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdd004ffd2711a6ca7b22ea9c5e5d0e5431688f7a0397e35d5b10f64437d8b69
description: Understand the input and output contract for the Context Service transform plug-in.
products:
  - Salesforce Document Generation
release: "264"
---
# Required Input and Output Parameters

Understand the input and output contract for the Context Service transform plug-in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Required Input

Document generation passes token data automatically by using a contract.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.39024390243903%">
          <col style="width:36.585365853658544%">
          <col style="width:19.512195121951223%">
          <col style="width:19.512195121951223%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7175e81">Input Key</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7175e84">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7175e87">Required</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7175e90">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d7175e81 ">TokenData</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7175e84 ">Context Service returns token data as a JSON string.</td>

            <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d7175e87 ">Yes</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d7175e90 ">
              <p>You can’t pass parameters, such as startTime, endTime, flags, or IDs. </p>
              <p style="margin-bottom:0;">All logic
                derives from values present in the token data.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Required Output

Document generation expects the transform plug-in to return token data in a specific structure.

   
| Output Key | Description | Required | Notes |
| --- | --- | --- | --- |
| TokenData | Transformed token data returns as a JSON string. | Yes | If the plug-in doesn’t return a valid JSON string under the TokenData key, document generation fails. |