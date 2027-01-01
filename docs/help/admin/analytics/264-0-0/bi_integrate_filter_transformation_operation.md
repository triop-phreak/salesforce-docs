---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0beb01fca0fc0d276d4095fd9c8a473343791e53fc47c99df9d487e39e88c387
title: filter Transformation Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_filter_transformation_operation.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_filter_transformation_operation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81ce590d19f43f2c16b709b5089fae7275681d9d9dca4f1556dfc5df7f7d3c0d
description: When you define a filter transformation, you set the action attribute to filter Transformation and specify the parameters.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# filter Transformation Parameters

When you define a filter transformation, you set the action attribute to `filter Transformation` and specify the parameters.

This table describes the settings for the filter node in the dataflow editor.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202929e44">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202929e47">Required?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d202929e50">Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d202929e44 ">Source</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d202929e47 ">Yes</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d202929e50 ">Node in the dataflow definition file that contains the dataset that you want to
              filter.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d202929e44 ">Use SAQL</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d202929e47 ">No</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d202929e50 ">Select whether to use a SAQL expression in the filter.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d202929e44 ">Filter</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d202929e47 ">No</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d202929e50 ">
              <p>Standard filter expression that specifies which records to include in the new
                dataset. See <a href="https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_filter_transformation_expressionsyntax.htm&amp;release=264.0.0&amp;type=5" title="You create a filter expression in the filter transformation based on one or more dimensions in a dataset. You can use a standard filter expression or a SAQL filter expression.">filter Expression Syntax</a>.</p>
              <p style="margin-bottom:0;">This field is visible
                when the Use SAQL option isn't selected.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d202929e44 ">SAQL Filter</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d202929e47 ">No</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d202929e50 ">
              <p>SAQL filter expression that specifies which records to include in the new
                dataset. See <a href="https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_filter_transformation_expressionsyntax.htm&amp;release=264.0.0&amp;type=5" title="You create a filter expression in the filter transformation based on one or more dimensions in a dataset. You can use a standard filter expression or a SAQL filter expression.">filter Expression Syntax</a>.</p>
              <p style="margin-bottom:0;">This field is visible
                when the Use SAQL option is selected.</p>
            </td>

          </tr>
        </tbody>
      </table>

This table describes the input parameters for the filter transformation in the dataflow JSON.

  
| Parameter | Required? | Value |
| --- | --- | --- |
| filter | No | Filter expression that specifies which records to include in the new dataset. See [filter Expression Syntax](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_filter_transformation_expressionsyntax.htm&release=264.0.0&type=5 "You create a filter expression in the filter transformation based on one or more dimensions in a dataset. You can use a standard filter expression or a SAQL filter expression."). |
| saqlFilter | No | SAQL filter expression that specifies which records to include in the new dataset. See [filter Expression Syntax](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_filter_transformation_expressionsyntax.htm&release=264.0.0&type=5 "You create a filter expression in the filter transformation based on one or more dimensions in a dataset. You can use a standard filter expression or a SAQL filter expression."). |
| source | Yes | Node in the dataflow definition file that contains the dataset that you want to filter. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note You can include either the `filter` parameter or the `saqlFilter` parameter in a filter node in the dataflow JSON, but not both.

#### See Also

- [filter Transformation](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_filter_transformation.htm&release=264.0.0&type=5 "The filter transformation removes records from an existing dataset. You define a filter condition that specifies which records to retain in the dataset.")