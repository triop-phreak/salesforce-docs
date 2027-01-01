---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 790ff4db6b2643df96d177a0083886608fc562abb0f9afc680c2bc9617ab1b72
title: Configure Summary Rollup Metrics for Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_configure_rollup_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_rollup_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4ce3a80e83482f6cac517947679beba8d20a47ee16df0e2fedea3162ee8aa6c
description: Create summary rollup metrics for a hierarchy type by using relevant node measure types. This node measure type determines the category that you want to summarize, such as total account balance or total opportunities.
products:
  - Financial Services
release: "264"
---
# Configure Summary Rollup Metrics for Flexible Hierarchies

Create summary rollup metrics for a hierarchy type by using relevant node measure types. This node measure type determines the category that you want to summarize, such as total account balance or total opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d193538e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d193538e68 ">To create a rollup metric for a node:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d193538e68 ">
              <p>Flexible Hierarchy Admin</p>
              <p>AND</p>
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup
                and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Make sure that you have added picklist values to the Node Measure Type field on the Flexible Hierarchy Node Summary object.
2. From Setup, in the Quick Find box, enter Flexible Hierarchies, and select **Flexible Hierarchy Setup**.
3. Click a hierarchy type where you want to configure rollup metrics.
4. To create summary rollup metrics:
    1. In the Summary Rollup Metrics section, click **New**.
    2. Enter a metric name and description.
        
        Enter a meaningful metric name and description to help users easily identify it. The name appears on the hierarchy node to show rollup values, such as total closed opportunities.
    3. Select a node measure type.
        
        To show rollup metrics correctly on hierarchy nodes, the node measure type picklist value in Object Manager must exactly match the measure type in the Data Processing Engine definition's Formula node. If they don't match, the metrics appear as null.
    4. Optionally, select the metric as Primary. If you select it, this metric is shown directly on the node without a side panel in the Graph view.
5. Save the changes.