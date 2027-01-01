---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8faf760f7ad0f26dab8215d0778128b078b84283b7c4b04732096c2db1b2cb76
title: Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_semantics.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d21ca85f2fa4265bd2001de3cb8d54cd9f9c697e0aa714bb84571fe6476a153
description: Tableau Semantics, the AI-powered semantic layer, maps your raw data to business-friendly terms and logic, the key to building reusable models and metrics that provide contextual, consistent, trusted insights.
products:
  - Cross Cloud
release: "264"
---
# Tableau Semantics

Tableau Semantics, the AI-powered semantic layer, maps your raw data to business-friendly terms and logic, the key to building reusable models and metrics that provide contextual, consistent, trusted insights.

- **[Set Scalable Targets with Data-Defined Goals](https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_data_goal.htm&release=264.0.0&type=5)**  
    Create dynamic goals based on a measure in the semantic data model. When an analyst creates a metric in the semantic data model, users can apply filters and follow the sub-metric. Anyone who filters or follows a sub-metric inherits the data-defined goal, and Tableau automatically displays the goal that matches the metric’s filters and time period, if one is available. For example, you can create a data-defined goal based on the win rate measure. If the team has a data-defined goal for a win rate of 30%, and the West territory has its own goal of 28%, then users who filter the sub-metric to the West territory see the correct goal—28%. This way, users don’t need to create individual goals for each sub-metric, and your team stays in sync working towards the same goal.
- **[Speed up Semantic Model Queries with Recommendations](https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_performance_recommendations.htm&release=264.0.0&type=5)**  
    Find and fix the modeling choices that slow your queries and raise compute costs, such as inefficient join settings or a mix of live and local data sources. Scan a semantic model from the Optimize Model panel, review each recommendation, and apply the changes you want without leaving the model.
- **[Add Verified Queries to a Tableau Next Data Kit](https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_add_verified_queries_data_kit.htm&release=264.0.0&type=5)**  
    Add verified questions to a data kit, and Tableau Next packages them with the semantic model that they belong to. Previously, you re-verified each question after every deployment.
- **[Test a Single Verified Query in Tableau Next Q&A Calibration](https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_single_verified_query_regression.htm&release=264.0.0&type=5)**  
    Check whether your verified queries still return the right answers after you change a semantic model. When you open a verified question in Q&A Calibration, Tableau Agent answers it and compares the query logic with the verified query that you saved. If the logic differs, the question is reclassified as Regression, and Tableau Agent stops using the verified query as guidance.
- **[Refine Semantic Models with Tableau Agent: Semantic Modeling (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_tableau_agent.htm&release=264.0.0&type=5)**  
    Enhance your semantic models with tighter integration of your data and your business concepts through AI suggested relationships and generated descriptions. Ask the Tableau Agent to suggest a refinement or apply a change to the open semantic model. Review the edits and then save or discard them. Those edits stay unsaved until you save or discard them.
- **[Run Queries Faster with Materialized Tables (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_materialized_tables.htm&release=264.0.0&type=5)**  
    Store a pre-aggregated, pre-joined, or pre-filtered semantic table in Data 360 so queries scan a smaller dataset and return faster. You build the table in the semantic model from data model objects or data lake objects, and you refresh it on a schedule or when you select Rerun. Dashboards, metrics, and agents query that table. Previously, Tableau Semantics ran each query live against the source data.
- **[Save Changes to Semantic Models When You’re Ready](https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_save_changes.htm&release=264.0.0&type=5)**  
    Now you can decide when and how to save your edits to semantic models. Semantic Model Builder stores your edits separate from the live model until you save them. Dashboards, visualizations, and agents in your production org continue using the last saved version while you work, so you can experiment, fix a relationship, or build a metric without changing a live dashboard during the edit. Previously, edits updated the live model immediately, and an in-progress change affected connected dashboards.
- **[Manage Semantic Model Versions](https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_version_history.htm&release=264.0.0&type=5)**  
    Each time you save a semantic model, Tableau Semantics stores the new version in version history and records who saved it. Use version history to return the model to an earlier saved version, or create a separate semantic model from an earlier version to leave the current model unchanged. A restore copies the selected version and makes that copy the current version, and its dashboards and visualizations start using the restored copy.
- **[Override Data Object Filters in Extended Semantic Models](https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_override_data_object_filter.htm&release=264.0.0&type=5)**  
    Easily create extended semantic models with unique filters. Override a filter that is defined on the base model's data objects, or add a filter on a data object from the base model, and the filter disconnects from the base model. The extended model has the filter you updated or added. Data object filters that you leave untouched continue to inherit from the base model.
- **[Run a Batch Regression Test for Verified Queries in Tableau Next Q&A Calibration](https://help.salesforce.com/s/articleView?id=release-notes.rn_semantics_batch_regression.htm&release=264.0.0&type=5)**  
    Run a group of verified queries through regression testing in one test suite, instead of running each verified query on its own. Q&A Calibration compares each current Tableau Agent answer with the saved query answer and reports the pass rate. A pass keeps the query Verified, clears the semantic model change warning, and leaves the verified query in use as guidance. A fail changes the classification to Regression and removes that verified query from guidance.