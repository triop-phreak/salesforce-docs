---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 017197781fe513a063dfbe103b681621c56d9a74f9d3064c0fdd5524c1b51775
title: Train the Model to Score Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pipeline_inspection_opportunity_scoring_train_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pipeline_inspection_opportunity_scoring_train_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b6d39e773b39f1032ac00ffbe696a673df3a58c87ea5f5e30e7737ed47d31ba
description: Build a predictive scoring model from your closed opportunities so sales teams see Healthy, Caution, and At Risk categories in Pipeline Inspection and Pipeline Forecasting.
products:
  - Sales Cloud
release: "264"
---
# Train the Model to Score Opportunities

Build a predictive scoring model from your closed opportunities so sales teams see Healthy, Caution, and At Risk categories in Pipeline Inspection and Pipeline Forecasting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Performance</strong> and <strong>Unlimited</strong> editions with Sales Cloud. In <strong>Enterprise</strong> Edition with Sales Cloud, this feature requires the Agentforce or Revenue Intelligence add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26257e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26257e61 ">To train the Opportunity Scoring model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26257e61 ">Customize Application AND Modify All Data</td>

          </tr>
        </tbody>
      </table>

Opportunity Score trains on your historical closed opportunities, and can also use engagement data and sales methodology data when those data sources are available and selected in setup. Training creates the model that assigns score categories and factor explanations to open opportunities. Confirm data readiness before you start training.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note

The model uses only the data sources available when you create the scoring configuration. If you later turn on another source, such as sales methodology, turn off Opportunity Score, turn it on again, and create a new configuration so the model can use all available sources.

1. From the gear menu, select **Salesforce Go**, and then search for **Opportunity Score** on the Salesforce Go Home page.
2. Click **Set It Up** next to Create Scoring Framework.
    
    Wait for the success message that lists which data sources are configured and which aren’t.
3. Click **Train the Model**.
4. To review data readiness for training, click **Review Framework** next to Train the Model.
    
    Confirm that your org meets the closed-won and closed-lost volume requirements and that the data sources you selected in setup are available. If readiness isn’t met, resolve the data gaps before you start training.
5. Click **Train the Model**.
    
    Wait for a day for scores to get generated.

After the model is trained and scores are generated, add the Opportunity Score component to the opportunity record page, and set score thresholds.