---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0061abd0dc27560d7c60f55bd04e6494fcc0d302a45dd23665a837d1e4a1205
title: Manage Data Objects in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_data_objects_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_objects_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66259108fbd6e6896b9171d2024c7258c973fd4449efc6ab1a09acb486248fc7
description: A data object includes ‌attributes and fields. You can add, edit, and delete a semantic model’s data objects.
products:
  - Data 360
release: "264"
---
# Manage Data Objects in Tableau Semantics

A data object includes ‌attributes and fields. You can add, edit, and delete a semantic model’s data objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank"><span>Data 360</span> edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d21421e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21421e63 ">To manage a data object:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21421e63 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
              <p>AND</p>
              <p style="margin-bottom:0;">Semantic Models object</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, on the Semantic Layer tab, select a model.
2. On the Model tab, expand **Data Objects**.
    
    Expand an object to see its fields.
3. To view information about a specific field, hover over it.
    
    ![Hovering over a field shows its details](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Object_Fields.png)
4. To edit a data object field, click the field name, and make your changes in the editing window.
    
    Changes made to the Data Object Field properties only apply to the ‌fields in the semantic model. The changes don’t affect Data Cloud objects and their fields.
5. Edit the basic properties.
    
    - **Field Name**—The name used for this field in the model.
    - **Field Type**—Determines if the field is a dimension or a measure.
    - **Description**—An optional description of the field.
    - **Field Visibility**—Determines whether the field is visible in the Visualization layer to the end user. All fields are visible by default.
6. You can also edit specific properties that are unique to calculated dimensions or calculated measures.
7. To save your changes, click **Apply**.
8. To add or remove objects, from **New**, select **Add Data Objects**.
    
    ![Adding a Data Object under the New menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_Object_Add.png)
9. Select or deselect the objects and then click **Create**.

- **[Relationships in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_relationship.htm&release=264.0.0&type=5)**  
    A relationship connects different tables based on common fields. Establish relationships between your data objects to enrich your data model without the need to define a join type. Using a relationship to combine objects makes data preparation and analysis easier and more intuitive. It’s recommended you use relationships to combine your data before trying out other options.
- **[Logical Views in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_logical_view.htm&release=264.0.0&type=5)**  
    A logical view is a data object that combines objects using joins or unions rather than relationships. Although a logical view is a separate object type in the semantic model, it functions like any data model object (DMO) or data lake object (DLO). Use logical views in relationships, calculated fields, metrics, and other semantic definitions.
- **[Shared Dimensions in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_shared_dimensions.htm&release=264.0.0&type=5)**  
    Analyze and compare data across multiple fact tables by connecting them through the same dimension tables. Build complex, business-relevant analysis in a clean and trustworthy way, avoiding duplicate relationships and eliminating cycles in your semantic model.
- **[Organizational Hierarchies in Tableau Semantics (Beta)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_org_hierarchy_overview.htm&release=264.0.0&type=5)**  
    Organizational hierarchies reflect your company's reporting structure — who reports to whom and how teams are organized — and let analysts and business users analyze metrics at any level of that structure in Tableau Semantics. Without organizational hierarchies, each organizational level requires a separate metric definition.
- **[Materialized Tables in Tableau Semantics (Beta)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_materialized_tables_overview.htm&release=264.0.0&type=5)**  
    A materialized table stores a semantic query result in Data 360 so dashboards, metrics, and agents query the saved rows.