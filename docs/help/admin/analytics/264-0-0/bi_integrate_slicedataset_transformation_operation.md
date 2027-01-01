---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 224bbff3295c65218776ce85e187f70119d28f0a989a7a598c63ed58a7e44c42
title: sliceDataset Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_slicedataset_transformation_operation.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_slicedataset_transformation_operation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7824154b81e93e43a01e465473334ca3020f0340cd0bb411c3eea45fcd27a9f2
description: Add a sliceDataset transformation to a dataflow either in the dataflow editor, or directly in the JSON dataflow definition file. The parameters you specify are the same for both methods.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# sliceDataset Parameters

Add a sliceDataset transformation to a dataflow either in the dataflow editor, or directly in the JSON dataflow definition file. The parameters you specify are the same for both methods.

To add a sliceDataset transformation in the dataflow editor, click ![sliceDataset button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataflow_editor_slicedataset_button.png).

To add a sliceDataset transformation in the JSON definition file, add a node and set the action attribute to `sliceDataset`.

This table describes the input parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:60%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143023e54">Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143023e57">Required?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143023e60">Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d143023e54 ">source</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d143023e57 ">Yes</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d143023e60 ">Node in the dataflow definition file that identifies the dataset that you want
              to slice. Input source for this transformation.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d143023e54 ">mode</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d143023e57 ">Yes</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d143023e60 ">
              <p>The action you want to take on the specified fields. Set it to <code>drop</code> to <em>remove</em> the fields. Set it to <code>select</code> to <em>keep</em> the fields.</p>
              <p style="margin-bottom:0;">A dataset must
                have at least 1 dimension field. If a sliceDataset node removes all dimension
                fields, the dataflow fails.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d143023e54 ">fields</td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d143023e57 ">Yes</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d143023e60 ">An array of names of the fields that you want to drop or select from the
              specified source node.</td>

          </tr>
        </tbody>
      </table>