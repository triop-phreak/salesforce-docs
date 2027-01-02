---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05da9e59911394134d77f540f8fdb31164fd8025275aa5221ffe9bf21e0a21f4
title: Optimise Flow Performance
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/prep/prep_optimize_performance.md
canonical_url: https://help.tableau.com/current/prep/en-gb/prep_optimize_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1906d029293f1b2a3aec5d6af02d6c6ce98355cbae3253cc9461cb64ee875561
description: Add, refresh, replace, and union data in the input step of a Tableau Prep flow.
products:
  - Tableau Prep
---
[Skip to main content](#main-content)

# Optimise Flow Performance

To get the best performance from Tableau Prep Builder and Tableau Prep Conductor, you can optimise how queries are pushed down to your underlying data sources and structure your flows to minimise unnecessary data processing.

## Use Performance Settings for Query Optimisation

_Supported in Tableau Prep Builder and Tableau Server version 2026.3 and later_

Tableau Prep includes query optimisation and collation settings designed to maximise the amount of data sent to the database when processing a flow, keeping processing inside native data connectors and reducing the amount of data transferred locally into the Hyper engine.

To configure Performance Settings for your flow:

1. In Tableau Prep Builder, open the flow you want to optimise.
2. From the tool bar, click Help > Settings and Performance > Performance Settings.
3. In the Performance Settings dialog, select from the following options:
    
    - Turn on all optimisation features (recommended): Enabled by default. This option automatically applies all recommended values.
    - Customise optimisation features: Select this option to manually adjust individual optimisation behaviours:
        
        - Allow federating tables within the same database connection: Controls connection reuse. When enabled, Tableau Prep attempts to send queries referencing multiple tables from the same database connection to the database. Sending the query to the database avoids materialising the tables into Hyper.
        - Don’t force binary collation when joining string fields that both have binary collations: Prevents Tableau Prep from unnecessarily casting join clauses to binary collation when both sides share binary collation. Preserving native collation maintains source database indexes and avoids forcing data materialisation into Hyper.
    
    ![Tableau Prep Performance Settings dialog.](/tableau/current/en-gb/prep/en-gb/Img/prep_performance_settings.png)

### When to adjust performance settings

- **Complex queries**: If a query is extremely complex (for example, intermediate joins and unpivots that multiply row counts significantly before a final pivot), pushing execution to the source database may perform worse than executing it in Hyper. In these cases, select Customise optimisation features and turn off Allow federating tables within the same database connection.
- **Legacy drivers and join errors**: If an older ODBC driver incorrectly reports binary collation when field collations actually differ, join operations may fail when forced binary collation is turned off. If you encounter join errors on string fields, customise your settings or update your database ODBC drivers.

## Best practices for fast flow processing

In addition to configuring Query performance settings, follow these best practices to ensure your flows run efficiently.

### Optimise the Input step early

- **Remove columns early**: Clear the tick box next to unused fields directly inside the Input step to exclude them. Dropping unnecessary fields early prevents Tableau Prep from spending memory and processing power downstream.
- **Filter rows early**: Apply filters directly in the Input step rather than waiting for a Clean step. This stops extra rows from entering the processing pipeline.
- **Use relative date filters**: Apply relative date filters (such as “Last 12 Months”) directly in input tables when historical data is not required.

### Manage data sampling during authoring

- **Limit preview rows**: Use data sampling in the Input step when designing flows to maintain interactive speed without experiencing lag.
- **Understand sample limits**: The default sample is capped at 1 million rows, but decreases as column count increases. Dropping unused fields keeps your sample size larger and more representative.

### Optimise interactive authoring and refresh rates

- **Pause interactive updates**: Click the Pause button in the toolbar to freeze interactive data grid updates when making structural edits to large flows.
- **Use Incremental Refresh**: Configure an Incremental Refresh on your outputs so Tableau Prep processes only new or updated rows during scheduled runs rather than reloading full data sets.

### Select fast output formats

- **Export to Hyper extracts**: When outputting data to files, select the Tableau Hyper (.hyper) extract format instead of .csv. Hyper files process and write exponentially faster than text files.