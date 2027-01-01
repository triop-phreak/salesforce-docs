---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 923c36dcbe312acdbdc2d1ee478d69a171841017bb431234122c4b7c7cc36f3d
title: Import and Export Data Pipelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_data_pipelines_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb0e3d73fd54c909156836172334b6d26ebdb8ecfe665ce4f0d75bc2eafcaca0
description: Export a data pipeline as a JSON file to save its configuration, datasets, and schedule. Import that file to reuse the pipeline structure.
products:
  - Data 360
release: "264"
---
# Import and Export Data Pipelines

Export a data pipeline as a JSON file to save its configuration, datasets, and schedule. Import that file to reuse the pipeline structure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d15606e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15606e55 ">To import or export a data pipeline:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15606e55 ">Edit data pipelines permission</td>

          </tr>
        </tbody>
      </table>

1. To export a pipeline, open the pipeline editor, and click **Export pipeline** on the toolbar.
    
    The entire pipeline configuration downloads as a JSON file.
2. To import a pipeline, click **Import pipeline** on the pipeline editor toolbar and select the JSON file.