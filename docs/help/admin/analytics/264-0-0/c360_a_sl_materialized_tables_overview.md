---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4ebd28e8445b1032b92902e7e59c3f949824a1681227bb9fd9af80b62527b43
title: Materialized Tables in Tableau Semantics (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_materialized_tables_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_materialized_tables_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49d501cfb3d219906ffe9215d41a805cde7cc6285ff80363cdeb4b0088cf5b8c
description: A materialized table stores a semantic query result in Data 360 so dashboards, metrics, and agents query the saved rows.
products:
  - Data 360
release: "264"
---
# Materialized Tables in Tableau Semantics (Beta)

A materialized table stores a semantic query result in Data 360 so dashboards, metrics, and agents query the saved rows.

### Required Editions

The data refreshes on the schedule that you set or when you refresh the table. Every analytical asset that uses the materialized table queries the most recent refresh. The query is faster because the result is stored in one table, pre-aggregated, pre-joined, or pre-filtered. Use a materialized table to improve query latency on a specific dataset, usually a large table with several joins that you want to precalculate.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Tableau Next editions with the Tableau Next standard license. See <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;type=5&amp;language=en_US" target="_blank">supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note Materialized Tables in Tableau Semantics is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## What a Materialized Table Stores

A materialized table is a data model object in Data 360 and is the saved result of a semantic query. When you save the semantic model, Tableau Semantics creates that object and a data transform that runs the query and writes the rows. The table appears on the canvas and under **Materialized view**. Relate it to other objects, and use it in any analytical asset that queries this object, such as a dashboard, a metric, or an agent.

A dashboard, metric, agent, or other analytical asset that uses the table queries the preprocessed data from the most recent refresh. Other queries in the model still read their source objects.

The first time you create a materialized table, Tableau Semantics creates a batch data transform. That transform runs the query and writes the rows. The first run can take several minutes. Open the transform on the **Batch Data Transforms** tab in Data 360, or in the Data Prep admin area in Tableau Next.

The table uses the same statuses as a batch data transform. For what each status means, see [Check Batch Data Transform Status](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_status.htm&type=5&language=en_US).

Select **Remove** to take the table off the model after you save. The data transform and the data model object remain in Data 360. Delete those objects in Data 360 to delete the stored rows.

To create a materialized table, see [Create a Materialized Table in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_materialized_tables_create.htm&release=264.0.0&type=5 "Build a materialized table in a Tableau Semantics model so dashboards, metrics, and agents query a preprocessed dataset. The table is created when you save the model. It refreshes on the schedule that you set or when you select Rerun.").

## How a Materialized Table Refreshes

The saved rows match the last successful run and stay in that state until the next refresh.

You set the refresh when you create the table. A scheduled table runs hourly, daily, or weekly, at the start date and start time you set. A daily schedule repeats every 1 through 31 days. A weekly schedule runs on the days that you select. For manual, the table has no schedule. Select **Rerun** on the table to refresh the saved rows.

![Overview of materialized tables](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/semantics/images/semanticlayer/SL_materialized_table_overview.png)

Each refresh runs the whole query again and replaces the saved rows. A change to the name, the description, or the schedule takes effect when you save the model. That save leaves the saved rows unchanged until the next run or until you select **Rerun**.

## Who Can Create a Materialized Table

Only a user who can create Data 360 assets can set up a materialized table. Data 360 admins and architects can create these assets.

A user who can access the semantic model sees the refreshed rows when object-level security, field-level security, and row-level security on the materialized table allow it.

Row-level security, field-level security, and object-level security on the source objects stay on those objects. Row-level security on the source objects isn’t applied to the materialized table automatically. Object-level security and field-level security do propagate.

You can apply security policies on the materialized table so they match the new data structure.

## When to Use a Materialized Table

Use a materialized table to improve query latency on a specific dataset, usually a large table with several joins that you want to precalculate. The table stores a pre-aggregated, pre-joined, or pre-filtered result, so analytical assets scan a smaller dataset. Each refresh replaces the full result. An analytical asset that uses the table queries the materialized table. Other queries in the model still read the source objects. Other semantic models can use the materialized table.

After you create a materialized table, you can't edit the query, the fields, or the filters. You can still change the name, the description, and the schedule.

- **[Create a Materialized Table in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_materialized_tables_create.htm&release=264.0.0&type=5)**  
    Build a materialized table in a Tableau Semantics model so dashboards, metrics, and agents query a preprocessed dataset. The table is created when you save the model. It refreshes on the schedule that you set or when you select Rerun.