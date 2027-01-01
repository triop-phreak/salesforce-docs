---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d56afecd2fdbc6d81045cebf5f4726abaf77c94a0af5f7923a664abb57f1f85a
title: View the Query Behind Your Lens
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_explorer_view_saql.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_view_saql.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac5b8d8701fbd815b91518e3be3ed265377ac2bae362da6b6c727adcf2c4de18
description: CRM Analytics uses Salesforce Analytics Query Language (SAQL) or Salesforce Object Query Language (SOQL) behind the scenes in lenses and dashboards to gather data for visualizations. You can view and edit the underlying code that’s written as you explore, or copy it for use elsewhere.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# View the Query Behind Your Lens

CRM Analytics uses Salesforce Analytics Query Language (SAQL) or Salesforce Object Query Language (SOQL) behind the scenes in lenses and dashboards to gather data for visualizations. You can view and edit the underlying code that’s written as you explore, or copy it for use elsewhere.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15743e74">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15743e74 ">To view visualizations:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15743e74 ">Use CRM Analytics</td>

            </tr>
          </tbody>
        </table>

1. Explore a dataset to get the visualization or table of data you want.
    
    ![Analytics explorer stacked bar chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/wave_charts_stackbar_officesupp_sales.png)
2. Click Query Mode to view the query's SAQL or SOQL code.
    
    ![Analytics explorer in saql mode](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_saql_mode.png)
3. To change the query, edit the code and then click **Run Query**.
    
    Query results appear in a table below the query editor.

For more information about SAQL, see the [CRM Analytics SAQL Developer Guide](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-intro.html).

## Tips and Considerations when Working with Lens Queries

Keep these tips and considerations in mind when working with the queries behind your lenses.

- To work with multiple datasets simultaneously, reference them in the JSON editor for the currently running lens. To open the editor, press Ctrl + E or Cmd + E and use the `load` statement to load each dataset you want to explore.
- If you run a query while exploring, the filters become read-only while in chart and table modes. To make the filters editable, click ![Analytics explorer history button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_view_history_button.png) and return to a point in the history before you ran the query.
- If you save the lens with filters in read-only mode, they remain in read-only mode. Your exploration history isn’t saved with the lens and can’t be used to undo the read-only state.
- If you want to work in query mode and apply conditional or number formatting to a column, or rename the column, run the query before making these changes.
- If your query includes interactions and you switch to Query Mode, continue making all subsequent changes in Query Mode. Editing a query using the interface afterward will disrupt existing interactions.