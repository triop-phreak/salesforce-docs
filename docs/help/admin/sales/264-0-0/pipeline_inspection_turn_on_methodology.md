---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c80beb2ed19e142f0dcd79111d9009c651194771e0be798961aacd137aa4e3b9
title: Turn On Sales Methodology
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_inspection_turn_on_methodology.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_turn_on_methodology.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2ccf72fa900c10dd490ed1705d2d2c760e02aaa654d924fbcc28fbddb143baa
description: To get your sales reps started tracking deals' progress by using a sales methodology, turn on and activate a methodology.
products:
  - Sales Cloud
release: "264"
---
# Turn On Sales Methodology

To get your sales reps started tracking deals' progress by using a sales methodology, turn on and activate a methodology.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Pipeline Inspection.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25724e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25724e58 ">To turn on Pipeline Inspection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25724e58 ">
              <p>Customize Application</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the gear icon, select **Salesforce Go**, and then search for Sales Methodology on the Salesforce Go Home page.
2. Turn on Sales Methodology.
    
    Turning on Sales Methodology also turns on Pipeline Inspection. Wait a few seconds for Pipeline Inspection to turn on.
3. On the Activate a Sales Methodology step, click **Manage**.
4. Select a sales methodology.
    
    Only one methodology can be active at a time, so choose the one that fits your business needs. You can customize a pre-built methodology template, such as MEDDICC, BANT, or SPIN, or create your own.
5. To activate the methodology, click **Review**, and then **Save**.
6. To get automated suggestions for updating your methodology criteria, go to the Turn On Methodology Criteria Suggestions step and turn on the setting. Pipeline Management is required to generate criteria suggestions.
    
    If you generate suggestions with a flow created from the Process Sales Methodology Criteria Suggestions flow template, turn on the setting to switch to nightly processing. The nightly job generates suggestions faster and removes the need to maintain a flow. Deactivate your flow before turning on the setting.

The Sales Methodology page shows your active methodology. Your sales reps see its criteria in the Sales Methodology column in Pipeline Inspection. For details, see [Track Deal Progress with Sales Methodology](https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_track_deal_progress_methodology.htm&release=264.0.0&type=5 "View and update deal progress using a structured sales methodology directly from Pipeline Inspection. The Sales Methodology column shows step-level progress and lets you update details from a side panel without leaving Pipeline Inspection.").

#### See Also

- [_Salesforce Help:_ Set Up Agentforce Pipeline Management](https://help.salesforce.com/s/articleView?id=sales.pipeline_mgmt_setup_parent.htm&language=en_US)