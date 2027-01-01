---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e694bae5fbe766e4b786c180f77a9ac9d8e0d5720fd38007c505673c1e95a4f
title: Configure a Start a Flow Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_widgets_configure_start_flow_interation.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_widgets_configure_start_flow_interation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 726547942c1c3966855c151ee1f065808b30f271efd5d7882782a668aa3ab8ba
description: You can configure Start a Flow interactions for custom autolaunched or screen flows.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Configure a Start a Flow Action

You can configure Start a Flow interactions for custom autolaunched or screen flows.

1. To edit the dashboard, click **Edit**.
2. Select a text widget, and in the right panel, click **Interaction**.
3. Click **Create Interaction**, and select the interaction.
4. For Event, select **Click**, and then click **Add Action**.
5. For Action, select **Start a Flow**.
    
    ![The Start a Flow action settings for the interaction.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_interactions_action_flow_panel.png)
6. For Flow, select a flow.
    
    Dashboard interactions support custom autolaunched and screen flows. Only active flows are visible. If you don’t see your flow, make sure that you’ve activated it. If you have no custom flows, go to the Flow Builder to create a flow. See [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US).
7. If the selected flow requires inputs to run, they’re listed with Add Mapping actions. For each flow input, click **Add Mapping**.
    1. Select the value type.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116652e124">Type</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d116652e127">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d116652e124 ">Static</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116652e127 ">Enter the input value.</td>

                  </tr>
                  <tr class="">
                    <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d116652e124 ">Dynamic Field</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d116652e127 ">
                      <ul>
                        <li>For Data Source, click <strong class="uicontrol">Choose Query</strong> and select
                          a query from a dataset. </li>

                        <li>For New Value, click <strong class="uicontrol">Select field</strong> and select a
                          query field for the input. </li>

                        <li>Select the interaction type.</li>

                      </ul>
                    </td>

                  </tr>
                </tbody>
              </table>
    2. Click **Update**.
8. Click **Apply**.
9. To test the interaction, preview the dashboard, and then save.