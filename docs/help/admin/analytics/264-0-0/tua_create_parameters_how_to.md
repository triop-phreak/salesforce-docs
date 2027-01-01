---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69bb0c3c969168f931490e7369e79ffbc94f2744576755309ce9cd6814badd1d
title: Use Parameters to Explore Data Dynamically in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_parameters_how_to.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_parameters_how_to.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97f40bdaae5642fcd5402609b9a826a70ae1f09b5ef24aafd9f6a2ecf74ba1d8
description: Define parameters in Tableau Next to explore what-if scenarios in dashboards and see how different inputs affect your business. Create a parameter on any field type and use it with a calculated field, filter, or reference line to update the visualization interactively. Use a parameter list to switch between fields or field values, such as countries, to compare each value’s impact separately. You can also create parameters for values outside the dataset, such as discount percentages, to see how they affect results.
products:
  - Tableau Next
release: "264"
---
# Use Parameters to Explore Data Dynamically in Tableau Next

Define parameters in Tableau Next to explore what-if scenarios in dashboards and see how different inputs affect your business. Create a parameter on any field type and use it with a calculated field, filter, or reference line to update the visualization interactively. Use a parameter list to switch between fields or field values, such as countries, to compare each value’s impact separately. You can also create parameters for values outside the dataset, such as discount percentages, to see how they affect results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9043e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9043e56 ">To define parameters in Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9043e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

For example, create a parameter to switch the sales and profit breakdown between city and state. In a chart visualization that shows sales and profit as columns, follow these steps.

1. Create a parameter.
    
    1. From the Data pane, click ![Tableau Next plus sign in the Data pane to create parameter and calculated field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_plus.png) and select **Create Parameter**.
    2. Enter a name for the parameter and select its data type.
    3. Choose **List** as the parameter type.
    4. Add the list values to include in the parameter list.
    5. Click **Save**.
    
    ![Add Parameter settings in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_add_parameter.png)
    
    The parameter now appears in the Data pane.
2. Create a calculated field to use with the parameter.
    
    1. From the Data pane, click ![Tableau Next plus sign in the Data pane to create parameter and calculated field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_plus.png) and select **Create Calculated Field**.
    2. In the calculated field editor, define the formula that specifies how the calculation responds to the selected parameter value.
    3. Validate the formula and click **OK**.
    
    The calculated field now appears in the Data pane.
3. Drag the calculated field onto **Rows**.
4. Optionally, you can reflect the parameter’s name in the calculated field’s name.
    1. From the calculated field’s drop-down menu, click **Edit Field Label**.
    2. In the Field Label box, click ![Tableau Next plus sign in the Edit Field Label box](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/field_label_plus.png)
    3. Select the parameter’s name and click **Apply**.
5. To add the visualization to a dashboard, click **\+ Add to Dashboard** .
6. Choose the dashboard you want to add the visualization and click **Select**.
7. Add the parameter to the dashboard.
    1. Drag the parameter widget to the dashboard.
    2. Click **Add Parameter**.
    3. In the Select a parameter window, choose the semantic model and the the parameter’s name.
    4. Click **Add**
8. To review the parameter in the dashboard, click **Preview**.
9. To apply your changes to the dashboard, click **Save**.

![Tableau Next parameter selector in a dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_parameter_selector.png)