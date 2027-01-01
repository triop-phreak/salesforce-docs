---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 689649d249b0dd134770895594a421c9eda47e5ce75aa5ecc9386a40815e3767
title: Create a Materialized Table in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_materialized_tables_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_materialized_tables_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11a27309be66cdda10e262892f8d486ee468a772e0f62a5dfabef86dc32bc7e5
description: Build a materialized table in a Tableau Semantics model so dashboards, metrics, and agents query a preprocessed dataset. The table is created when you save the model. It refreshes on the schedule that you set or when you select Rerun.
products:
  - Data 360
release: "264"
---
# Create a Materialized Table in Tableau Semantics

Build a materialized table in a Tableau Semantics model so dashboards, metrics, and agents query a preprocessed dataset. The table is created when you save the model. It refreshes on the schedule that you set or when you select Rerun.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Tableau Next editions with the Tableau Next standard license. See <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;type=5&amp;language=en_US" target="_blank">supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d11555e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11555e67 ">To create a materialized table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11555e67 ">Tableau Next Admin OR Tableau Next Platform Analyst OR Data 360 Architect</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note Materialized Tables in Tableau Semantics is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Open a semantic model that includes source objects with data. **Materialized Table** is unavailable on the **New** menu when your access to data transforms is read-only.

A materialized table is a data model object in Data 360. A batch data transform fills that object with the query result. Dashboards, metrics, and agents that use the table query the preprocessed data from the most recent refresh. A user who can access the semantic model sees those rows when object-level security, field-level security, and row-level security on the materialized table allow it. Row-level security on the source objects isn’t applied to the materialized table automatically. Object-level security and field-level security do propagate. You can apply security policies on the materialized table so they match the new data structure.

1. In Tableau Semantics, open the semantic model you want to edit.
2. From the **New** menu, select **Materialized Table**.
3. Select **Create from DMO** or **Create from DLO**, and then select **Next**.
    
    **Create from DMO** uses the data model objects in the model.
    
    **Create from DLO** uses data lake objects, and the field list shows only those objects.
4. Add dimensions and measures, and then select **Run**.
    
    ![Create materialized tables](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_materialized_table_create.png)
5. To filter the rows, select **Filter** and add the filters. To leave the total out of the preview, select **Hide total**. **Sample Size Rows** sets how many rows the preview shows.
    
    ![Create materialized table - select filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_materialized_table_create_filter.png)
6. To read the generated SQL, select **Custom SQL**. The SQL query matches the fields and filters that you selected. The preview shows the columns for the selection. If a calculated field uses `FINDNTH`, `DATENAME`, `RANK_MODIFIED`, or `PREDICT`, remove that field before you select **Next**.
    
    ![Create materialization table - view SQL query](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_materialized_table_create_SQL.png)
7. Select **Next**.
8. Enter a name and a description, and review the API name. Use a name that is unique in the model and unique among data transforms and data model objects in Data 360.
    
    ![Create materialized table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_materialized_table_create_name_desc.png)
9. From Write Mode, select **Replace**. Select a primary key and a key qualifier. **Run and Create** becomes available after you set the primary key and the key qualifier.
10. For Run Mode, select **Scheduled** or **Manual**. For a schedule, set Start Date, Start Time, Frequency, and Run Every. For a daily frequency, enter a value from 1 through 31. For a weekly frequency, select the days the table runs. Manual has no schedule.
    
    ![Create materialized table (run mode)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_materialized_table_create_run_mode.png)
11. Review Optimization Impact. The panel shows the number of rows in the materialized table and the number of rows that the original query processes.
12. Select **Run and Create**.
    
    The table appears on the canvas and under **Materialized view** in the model object list.

Creating the table creates a batch data transform. Open it on the **Batch Data Transforms** tab in Data 360, or in the Data Prep admin area in Tableau Next. The table uses the same statuses as a batch data transform.

A run can take several minutes. Open the table on the canvas. To use the table in a dashboard, metric, agent, or other analytical asset, relate the materialized table to another object and save the model.

After you create the materialized table, you can't edit the query, the fields, or the filters. A later change to the name, the description, or the schedule takes effect when you save the model. The saved rows stay unchanged until the next scheduled refresh or until you select **Rerun**.

Other semantic models can use the materialized table.