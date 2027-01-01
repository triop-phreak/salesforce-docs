---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a1be3ad2817ffce5962fc2d6918d6affa7c40a923e904c47b412f990325424a
title: Decision Tables for Business Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/decision_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdf199846ad35c2538366e8a782cb12283df268cdc4937316b336951d8e0a0fd
description: Decision tables are complex lookup tables that read business rules with multiple inputs, and return multiple outputs for records in your Salesforce org, or for the values that you specify. Rules are records in a standard object, custom object, or a custom metadata type.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Decision Tables for Business Rules Engine

Decision tables are complex lookup tables that read business rules with multiple inputs, and return multiple outputs for records in your Salesforce org, or for the values that you specify. Rules are records in a standard object, custom object, or a custom metadata type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note If you use decision tables as part of Loyalty Management or Rebate Management, see [Decision Table](https://help.salesforce.com/s/articleView?id=ind.concept_decision_table.htm&type=5&language=en_US).

Create decision tables in Business Rules Engine, and use them in flows or expression sets. If you use custom or third-party tools to create workflows, use Connect APIs to integrate decision tables in your workflows.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)

Important If an object-based decision table returns multiple outputs, the expression set reads only the first result from that decision table.

Expression sets read multiple results only from CSV-based decision tables that return multiple outputs.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_important.png)

Important If you are using a custom profile in Salesforce, ensure that you have enabled the View Setup and Configuration permission from the Setup menu to have access to decision tables.

- **[Decision Table Terms in Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.key_decision_table_terms_in_business_rules_engine.htm&release=264.0.0&type=5)**  
    Here are the key terms used in decision tables.
- **[Supported Data Types and Operators in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.supported_data_types_and_operators_in_decision_tables.htm&release=264.0.0&type=5)**  
    Decision tables support specific field types as inputs and outputs. A field’s data type determines the field's available operators.
- **[How Grouping Works in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.how_grouping_works_in_decision_tables.htm&release=264.0.0&type=5)**  
    When you create a decision table, you can group the table’s rows by input fields. Grouping splits each unique combination of values in the grouping field rows into their individual group. By categorizing the data logically, when you provide input values from the grouping fields for lookup, the lookup considers only the group associated with that value. Grouping helps streamline the lookup process by focusing only on the relevant information for the given input values.
- **[How Source Filters Work in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_sourcefilters_dt.htm&release=264.0.0&type=5)**  
    Narrow down the source object rows by using source filters when the source object has many rows. Use source filters to consider only relevant records from a large pool of records for decision-making.
- **[Input Field Conditions in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.input_field_conditions_in_decision_tables.htm&release=264.0.0&type=5)**  
    When you create a decision table, select a source object for the decision table. Next, select the fields that you want to use as input and output. Finally, specify the condition logic for the input fields so that the decision table can evaluate input values or records from the object against the logic that you specify.
- **[How Result Filters Work](https://help.salesforce.com/s/articleView?id=ind.bre_how_decision_table_result_filter.htm&release=264.0.0&type=5)**  
    When you create a decision table, you can specify how you want the table’s results to be filtered. The filter you choose determines whether you get a single matching result or multiple. If there are multiple results, filtering also determines the order in which the results appear.
- **[How Null Values Work in Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_null_values_dt.htm&release=264.0.0&type=5)**  
    How decision tables treat null and blank input cells depends on the table type. In standard decision tables, use the Consider Null Values for Lookup option to control how rows with null values are matched during lookup. In advanced decision tables, Consider Null Values for Lookup isn't supported. Blank cells in optional input columns always act as wildcards and match any supplied value.
- **[Considerations for Creating Decision Tables](https://help.salesforce.com/s/articleView?id=ind.decision_table_limits.htm&release=264.0.0&type=5)**  
    Before you plan and create decision tables in your Salesforce org, review these considerations.
- **[Decision Table Asynchronous Events](https://help.salesforce.com/s/articleView?id=ind.bre_dt_decision_table_asynchronous_events.htm&release=264.0.0&type=5)**  
    Trigger actions when decision table operations like Activation, Refresh, or CSV uploads complete asynchronously.
- **[Best Practices for Optimum Performance and Scalability of Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_best_practises_decision_table.htm&release=264.0.0&type=5)**  
    When you use decision tables for your decision-making process, it's important that you optimize them for scalability and performance. Scalability refers to the ability of decision tables to handle large datasets without compromising performance. Performance makes sure that decision tables operate at their highest efficiency with minimal latency and reduced processing time.
- **[How to Choose Between Standard and Advanced Decision Table Types](https://help.salesforce.com/s/articleView?id=ind.bre_choosing_decision_table_type.htm&release=264.0.0&type=5)**  
    Optimize your rule management based on the size and complexity of data by selecting the right decision table type. This categorization improves system performance and storage efficiency, ensuring fast and scalable decision-making processes. Customize your tables to improve flexibility and resource allocation.
- **[Create a Decision Table](https://help.salesforce.com/s/articleView?id=ind.create_a_decision_table.htm&release=264.0.0&type=5)**  
    Create decision tables to read business rules and use the matching results in expression sets or flows. When you create a decision table, you can set the volume and complexity required for the table to match your data and business needs. You can define the source data for your decision tables as a combination of source objects and related objects, or a CSV file. You can also use ready-to-use, industry-based templates to quickly create a decision table.
- **[Activate a Decision Table](https://help.salesforce.com/s/articleView?id=ind.activate_decision_table.htm&release=264.0.0&type=5)**  
    You can use decision tables in expression sets in Business Rules Engine, and in flows only when the decision tables are active.
- **[Refresh a Decision Table](https://help.salesforce.com/s/articleView?id=ind.bre_refresh_decision_table.htm&release=264.0.0&type=5)**  
    To meet evolving business requirements, you can add, update, or remove decision table rows. If you update the object or the custom metadata type that contains the row data, refresh the decision table to make sure that the outcomes are based on the latest data.
- **[Tips to Manage Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_tips_to_manage_decision_tables.htm&release=264.0.0&type=5)**  
    You can modify or delete decision tables used in expression set versions to keep your rules up to date with changing business requirements.
- **[Considerations for Migrating Decision Tables](https://help.salesforce.com/s/articleView?id=ind.bre_decision_table_migration_considerations.htm&release=264.0.0&type=5)**  
    Before you plan to migrate a decision table from a source org to a target org, review the migration considerations.
- **[Decision Tables for Developers](https://help.salesforce.com/s/articleView?id=ind.decision_tables_for_developers.htm&release=264.0.0&type=5)**  
    Developers in your Salesforce org can employ developer resources to use and extend decision tables.