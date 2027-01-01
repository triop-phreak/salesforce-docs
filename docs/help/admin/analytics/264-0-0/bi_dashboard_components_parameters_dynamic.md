---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08cbc37bd4ead9d721eeac6d730b3a1a914dfba42aafe793431b5f8ed7d66dcb
title: Use a Parameter with a Dynamic Value Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_components_parameters_dynamic.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_components_parameters_dynamic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4904d4fe36051cf85c84d10457173515bdfbfdfe26630820b8532a655f7ff44
description: In this example a parameter is added to enable a dashboard filter to update a component chart by Industry selections.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Use a Parameter with a Dynamic Value Type

In this example a parameter is added to enable a dashboard filter to update a component chart by Industry selections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48051e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48051e70 ">To create a parameter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48051e70 ">Create and Edit Analytics Dashboards</td>

          </tr>
        </tbody>
      </table>

![Dashboard with a filter and component with a bar chart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_components_parameters_dynamic_3.png)

1. Create a parameter in the component widget and copy its parameter ID.
2. Add the parameter to the filter. Click the Query tab and paste the copied parameter ID to the filters value.
    
    ![Adding a parameter to the component's filter query.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_components_parameters_10.png)
3. Save the component.
4. Edit the dashboard where the component is embedded.
5. Click the updated component widget and click the **Parameters** tab.
    
    ![Parameters link](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_components_parameters_7.png)
6. Click the parameter you created.
    
    ![List of parameters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_components_parameters_list.png)
7. Select **Dynamic** from the Value Type dropdown menu.
    
    ![Selecting the parameter to Dynamic and choosing a data source.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_components_parameters_11.png)
8. Click **Choose Query** and select the filter query for the component to interact with.
    
    ![Dashboard filter updating a component chart](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_components_parameters_12.png)
9. Select a field value from the New Value menu that the component filters by.
10. Select an interaction type then click **Update**.
11. Dashboard filter selections now update the component.
    
    ![Dashboard filter updating the component.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_components_parameters_dynamic_4.png)

#### See Also

- [Interactions in Dashboards](https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-in-wave-designer.html)