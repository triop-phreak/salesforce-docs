---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48f75f02b0f8470fc58648218393bce02bcd5ea88624b0ffdd0dda3fd5306586
title: Use Parameters to Make Components Dynamic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_components_parameters_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_components_parameters_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f7d31a129371d918d93f4655ffde98a766ef60bf253530e23478c675f18c366
description: Parameters are configurable options that adjust a component's behavior and appearance according to specific requirements or preferences without rebuilding the component.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Use Parameters to Make Components Dynamic

Parameters are configurable options that adjust a component's behavior and appearance according to specific requirements or preferences without rebuilding the component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d157828e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157828e70 ">To create a parameter:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157828e70 ">Create and Edit Analytics Dashboards</td>

          </tr>
        </tbody>
      </table>

Watch a Demo: [![Watch Video Demo](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/resources-global/_corporate/images/play_btn.png) Get Multiple Use Cases With Components Using Parameters](https://salesforce.vidyard.com/watch/Kad7PBfH1MqDNNEzkrCnAV)

Parameters enhance component reusability by providing benefits that include customization options, flexibility to handle different scenarios, and configurability. By using parameters effectively, components become versatile and adaptable building blocks that can be reused across various projects and contexts, saving development time and effort.

 
| Benefit | Description |
| --- | --- |
| Customization | Parameters provide a way to customize the behavior and appearance of a component. By defining parameters for various aspects of a component, such as format changes or query options, you can make the component more adaptable to different use cases. Use stakeholder input for these parameters to tailor components to specific business needs without recreating the underlying component. |
| Flexibility | Parameters allow components to handle different data inputs. For example, a component with a table can have parameters for the column configuration, sort options, and filter criteria. By defining these parameters, the component can be reused with customized configurations making it adaptable to a wide range of scenarios. Parameters can also enable interactions with dashboards, such as passing a dashboard filter selection to a component. |
| Configurability | Parameters allow dashboard builders to configure components without starting over. By exposing configurable parameters, the component can be easily adjusted to fit specific requirements, promoting reusability across projects without the need for extensive modifications. |

1. To create a parameter, edit an existing component or create one.
2. Create a widget or select an existing widget in the component.
3. Click **Advanced Editor**.
4. Click the **Create Parameter** link.
    
    ![Create Parameter link.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_components_parameters_2.png)
5. Add a parameter label, optional description, and a default value that’s used if no other value is found.
    
    ![Parameter link with parameter attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_components_parameters.png)
6. Click **Create**. The parameter ID is automatically saved to the clipboard. You can also use the ![Pasting a parameter to a widget attribute](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_components_parameters_copy.png) button.
    
    After a parameter is created it’s now ready to be inserted in the component’s widget and query properties.
7. Click **Close**.
8. Click the Widget and Query tabs and paste the copied parameter to the applicable properties.
    
    ![Widget and query tabs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_components_parameters_4.png)
9. Click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example This component is embedded in multiple sales dashboards that use the same metrics. However, dashboard stakeholders want to see the component presented in different ways, such as grouping the bar chart by province or account owner. This type of request often required recreating the component.

![Component chart with sum of annual revenue grouped by country.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_components_parameters_create.png)

Instead, you can make the applicable widget and query properties dynamic to enable the desired chart organization.

![Parameter inserted in the chart’s widget properties to support new groupings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_components_parameters_4.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Use CTRL/CTL+F to locate the values you want to update.

![Parameter inserted in the chart’s query properties to support new groupings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_components_parameters_create_2.png)

The component chart can now accept new field values to group by without recreating the component.

![Component in multiple dashboards with different groupings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_components_parameters_create_3.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Parameters only support text and numeric values. When using query fields as text, its case must match the field as it appears in the dataset to be recognized.

- **[Parameter Value Type](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_components_parameters_value_types.htm&release=264.0.0&type=5)**  
    Parameters offer a versatile way to reuse components and manage how updates are implemented according to your requirements.
- **[Use a Parameter with a Dynamic Value Type](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_components_parameters_dynamic.htm&release=264.0.0&type=5)**  
    In this example a parameter is added to enable a dashboard filter to update a component chart by Industry selections.
- **[Use a Parameter with a Static Value Type](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_components_parameters_static.htm&release=264.0.0&type=5)**  
    In this example a parameter is added to the appropriate widget and query values to update a component chart by different groupings.
- **[Use a Parameter to Update a Query](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_components_parameters_use_case.htm&release=264.0.0&type=5)**  
    In this example dashboard stakeholders want the flexibility to add filter values and fields to a single column in a table. This type of request can be complicated because it requires passing data to a portion of a query. However, you can insert a parameter into the column filter to be updated with desired values and fields. The parameter can be set up to work as a static or a dynamic value type.
- **[Manage Parameters](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_components_parameters_manage.htm&release=264.0.0&type=5)**  
    You can edit parameters to make minor adjustments or change for a different use, and delete them when they’re no longer needed.

#### See Also

- [CRM Analytics Dashboard JSON Overview](https://developer.salesforce.com/docs/analytics/bi-dev-guide-json/guide/bi-dbjson-intro.html)
- [Interactions in Dashboards](https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-in-wave-designer.html)
- [CRM Analytics Dashboard JSON Overview](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-intro.html)