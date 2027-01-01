---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cef6deae91fbc8dff9c7088da3071082c6f71de76a968a831ad6e7d88f8fe5a
title: Apache Ossie in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_osi_support_tab_semantics.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_osi_support_tab_semantics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a7a53a813b473a8837caa9912ccbf172e46441a8a023e5ea2f807f3b192219d
description: Tableau Semantics creates a semantic model from an Apache Ossie file so that tools that support Ossie use the same definitions.
products:
  - Data 360
release: "264"
---
# Apache Ossie in Tableau Semantics

Tableau Semantics creates a semantic model from an Apache Ossie file so that tools that support Ossie use the same definitions.

### Required Editions

Apache Ossie is an open-source specification for semantic model definitions. Tools that support Ossie share datasets, relationships, fields, and metrics. Apache Ossie is an incubating project at the Apache Software Foundation. It was formerly called the Open Semantic Interchange (OSI).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

## Metric Definitions from External Semantic Models

Apache Ossie is a shared semantic layer. Each tool that supports Ossie converts its semantic model to Ossie and from Ossie. A separate calculation in Tableau Semantics gives Tableau Next a different number from the number that a tool uses the Ossie definitions.

An Ossie file carries the datasets, fields, relationships, and metrics from that external semantic model, such as a model in Snowflake, dbt, Looker, or Databricks. Your company keeps authoring those definitions in the external tool. Tableau Semantics reads the Ossie file and creates a semantic model from data that is already available in Data 360. The rows are stored in Data 360, or Data 360 queries them in the external system without making a copy.

Create the model from an Ossie file when the external semantic model is the source of the definitions and the rows are in Data 360. Create the model in Tableau Semantics when the definitions start from Data 360 objects. See [Create a Semantic Model from an Apache Ossie File](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_osi_workflow.htm&release=264.0.0&type=5 "Prepare an Apache Ossie file, convert it, and create a semantic model for Tableau Next and Agentforce.") for the procedure to create a model.

## What Tableau Semantics Creates from an Ossie File

Each vendor owns the converters between its semantic model and Apache Ossie. Snowflake owns the Snowflake converters. Tableau owns the Tableau Semantics converter. A vendor converter writes an Ossie file from that vendor's model. The Tableau converter reads the Ossie file and writes a Tableau semantic model.

The Apache Ossie project publishes the translators that are available. The Salesforce translator then reads that Ossie file and writes a Tableau semantic model in JSON. The Tableau converter reads an Ossie file and writes a Tableau semantic model.

After the model is created, query it the same way that you query any other Tableau semantic model. Tableau Next and Agentforce use that model

## Limitations

- Tableau Semantics supports Apache Ossie 0.1.1. Files in other Ossie versions are not supported.
- Calculated fields and metrics aren’t translated. Add them to the semantic model after you create it.
- Tableau Semantics does not sync changes from the external semantic model.
- Object and field API names in the Ossie file must match the API names in Data 360. The converter doesn’t rename fields or look up columns.

- **[Create a Semantic Model from an Apache Ossie File](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_osi_workflow.htm&release=264.0.0&type=5)**  
    Prepare an Apache Ossie file, convert it, and create a semantic model for Tableau Next and Agentforce.