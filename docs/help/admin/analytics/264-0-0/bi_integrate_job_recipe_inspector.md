---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54edc55b08bb7dba1905bcf82a2d3bb405c3023666d1ba8791905dca4a6ec49a
title: Use the Recipe Inspector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_job_recipe_inspector.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_inspector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79c67f642441e61ca0569c19fbc1e0516c2685430e4a1ee0c819d763d5d9b686
description: Use the CRM Analytics recipe inspector to troubleshoot issues and improve performance. Deep-dive into your recipe jobs to view the detailed information at each stage of the flow. Monitor individual node performance and status. You can quickly identify a slow join or a transformation node that failed to make fixes immediately.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Use the Recipe Inspector

Use the CRM Analytics recipe inspector to troubleshoot issues and improve performance. Deep-dive into your recipe jobs to view the detailed information at each stage of the flow. Monitor individual node performance and status. You can quickly identify a slow join or a transformation node that failed to make fixes immediately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100656e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100656e70 ">To inspect a recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100656e70 ">Edit Dataset Recipes</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100656e70 ">To view a recipe:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100656e70 ">View Dataset Recipes</td>

          </tr>
        </tbody>
      </table>

1. In Data Manager, click **Jobs Monitor**.
2. Select a job to view the Job Progress details.
3. To inspect the recipe transformations, click **Transform Data**.
    
    ![Highlights the transform node in the recipe job progress details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi_integrate_recipe_inspector.png)
    
    The recipe inspector shows the node performance breakdown, detailing the stage names, statuses, the # rows in and out for each stage, and the stage duration.
    
    ![The transform node details for a recipe job.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi_integrate_recipe_inspector_nodes.png)
4. To inspect a specific node, especially nodes with warning or failed statuses, click the stage name to open the recipe editor.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note Users with recipe view only permissions can view the stages, but can’t open the recipe editor.

For more information on specific recipe inspector details, see [Recipe Inspector Scenarios](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_inspector_scenarios.htm&release=264.0.0&type=5 "The CRM Analytics recipe inspector details provide information about the complexity of runtime processing. The following are common scenarios seen in the recipe inspector and what they mean.").