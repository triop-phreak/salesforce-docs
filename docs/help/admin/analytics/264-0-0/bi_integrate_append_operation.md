---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3330c0f240510c9f1dc7c9102de95dd3b1b457bbb6b2f90bf7dc844ddf4ed00
title: append Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_append_operation.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_append_operation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86a98baad8f4fd75c6281676e8909174bc2cf052b92c890d8e7e70efdb0ca1ca
description: When you define an append transformation in the dataflow JSON, you set the action attribute to append and specify the parameters.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# append Parameters

When you define an append transformation in the dataflow JSON, you set the action attribute to `append` and specify the parameters.

This table describes the settings for the append node in the dataflow editor.

  
| Setting | Required? | Value |
| --- | --- | --- |
| Sources | Yes | Nodes in the dataflow that identify the dataset that you want to merge. |
| Allow disjoint schema | No | Select to allow appending of datasets with different schema. If this setting isn’t selected, appending datasets with different schemas causes the dataflow to fail. |

This table describes the input parameters for the append transformation in the dataflow JSON.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.21364452423698%">
          <col style="width:17.953321364452425%">
          <col style="width:48.83303411131059%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188680e104">Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188680e107">Required?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d188680e110">Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d188680e104 ">sources</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d188680e107 ">Yes</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d188680e110 ">Nodes in the dataflow definition file that identify the dataset that you want
              to merge.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d188680e104 ">enableDisjointedSchemaMerge</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d188680e107 ">No</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d188680e110 ">
              <p>Indicates whether appending datasets with different schema is allowed. </p>
              <ul>
                <li>To allow appending of disjoint schema, set to true.</li>
                <li>To prevent appending of disjoint schema, set to false. The default is
                  false.</li>
              </ul>
              <p>Example:</p>
              <p><code>"enableDisjointedSchemaMerge": true</code></p>
              <p style="margin-bottom:0;">If this parameter
                is set to false, appending datasets with different schemas causes the dataflow to
                fail.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [append Transformation](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_append_transformation.htm&release=264.0.0&type=5 "The append transformation combines rows from multiple datasets into a single dataset.")