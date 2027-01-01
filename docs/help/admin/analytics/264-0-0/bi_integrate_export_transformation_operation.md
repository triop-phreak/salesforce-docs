---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f99ab81a8ac10566418557770f81028ab70f4e21c6422e4a248cebd0092ee09a
title: export Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_export_transformation_operation.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_export_transformation_operation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ce52acdbbcf1fe0fb6c948b2aaac9b3a630d94a4b873a25b844c2805e259b93
description: Add an export transformation to a dataflow either in the dataflow editor, or directly in the JSON dataflow definition file. The parameters you specify are the same for both methods.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# export Parameters

Add an export transformation to a dataflow either in the dataflow editor, or directly in the JSON dataflow definition file. The parameters you specify are the same for both methods.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The export transformation is available in Salesforce orgs that have Einstein Discovery enabled.

To add an export transformation in the dataflow editor, click ![sliceDataset button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_integrate_dataflow_editor_export_button.png).

To add an export transformation in the JSON definition file, add a node and set the action attribute to `export`.

This table describes the input parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.37222870478413%">
          <col style="width:11.668611435239207%">
          <col style="width:54.95915985997666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195336e57">Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195336e60">Required?</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d195336e63">Value</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d195336e57 ">
              <p>In dataflow editor: <strong class="uicontrol">Source Node</strong></p>
              <p style="margin-bottom:0;">In dataflow JSON:
                <code>source</code>
              </p>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d195336e60 ">Yes</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d195336e63 ">Node in the dataflow that identifies the dataset that you want to export. Input
              source for this transformation.</td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d195336e57 ">
              <p>In dataflow editor: <strong class="uicontrol">Target</strong></p>
              <p style="margin-bottom:0;">In dataflow JSON: <code>target</code></p>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d195336e60 ">Yes</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d195336e63 ">
              <p>The destination for the exported data.</p>
              <p>In the dataflow editor, select
                <kbd>Einstein Discovery</kbd>.
              </p>
              <p style="margin-bottom:0;">In the dataflow definition
                file, specify <code>EinsteinDiscovery</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d195336e57 ">
              <p>In dataflow editor: <strong class="uicontrol">User</strong></p>
              <p style="margin-bottom:0;">In dataflow JSON: <code>userId</code></p>
            </td>

            <td data-label="Required?" class="slds-cell-wrap" style="vertical-align:top;" headers="d195336e60 ">Yes</td>

            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d195336e63 ">
              <p>The Id of the user who can access the data in Einstein Discovery.</p>
              <p style="margin-bottom:0;">In the
                dataflow editor, you can search for the user by name in this field.</p>
            </td>

          </tr>
        </tbody>
      </table>