---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8986d0c524d370619acadd12483a4b42c78a0c3f06998ad2947749ddba6bc3a6
title: Requirements and Considerations for Using Explain Data
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/explain_data_requirements.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/explain_data_requirements.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a4da8be6e721727b0f4e9b3d2383471b6424bf52c4fc99cb707adcccbd609c2
description: Understand requirements and considerations for getting good results from Explain Data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Requirements and Considerations for Using Explain Data

Explain Data is always available to authors in Tableau Desktop.

For Tableau Cloud and Tableau Server: When Explain Data is enabled for a site, Creators and Explorers with the appropriate permissions can run Explain Data when editing a workbook. All users with the appropriate permissions can run Explain Data in viewing mode in published workbooks. For more information, see [Control Access to Explain Data](https://help.tableau.com/current/pro/desktop/en-gb/explain_data_control_access.htm).

## What makes a viz a good candidate for Explain Data

Explain Data works best on visualisations that require deeper exploration and analysis, rather than infographic-style, descriptive vizzes that communicate summarised data.

- Row-level data is necessary for Explain Data to create models of your data and generate explanations. Vizzes with underlying, row-level data, where relationships might exist in unvisualised fields are good candidates for running Explain Data.
- Vizzes based on pre-aggregated data without access to row-level data are not ideal for the statistical analysis performed by Explain Data.

## What data works best for Explain Data

When you are using Explain Data in a worksheet, remember that Explain Data works with:

- **Single marks only** – Explain Data analyses single marks. Multiple mark analysis is not supported.
- **Aggregated data** – The view must contain one or more measures that are aggregated using SUM, AVG, COUNT or COUNTD. At least one dimension must also be present in the view.
- **Single data sources only** –The data must be drawn from a single, primary data source. Explain Data does not work with blended or cube data sources.

When preparing a data source for a workbook, keep the following considerations in mind if you plan to use Explain Data during analysis.

- Use a data source with underlying data that is sufficiently wide. An ideal data set has at least 10-20 columns in addition to one (or more) aggregated measures to be explained.
- Give columns (fields) names that are easy to understand.
- Eliminate redundant columns and data prep artifacts. For more information, see [Change fields used for statistical analysis](https://help.tableau.com/current/pro/desktop/en-gb/explain_data_lm_status.htm#IncludeExcludeFields).
- Don't discard unvisualised columns in the data source. Explain Data considers fields in the underlying data when is analyses a mark.
- Low cardinality dimensions work better. The explanation of a categorical dimension is easier to interpret if its cardinality is not too high (< 20 categories). Dimensions with more than 500 unique values will not be considered for analysis.
- Don't pre-aggregate data as a general rule. But if the data source is massive, consider pre-aggregating the data to an appropriate level of detail.
- Use extracts over live data sources. Extracts run faster than live data sources. With live data sources, the process of creating explanations can create many queries (roughly one query per each candidate explanation), which can result in explanations taking longer to be generated.

## Situations where Explain Data is not available

Sometimes Explain Data will not be available for a selected mark, depending on the characteristics of the data source or the view. If Explain Data cannot analyse the selected mark, the Explain Data icon and context menu command will not be available.

<table class="table--stripes"><colgroup><col style="width: 40%;"><col style="width: 60%;"></colgroup><tbody><tr><td>Explain Data can't be run in views that use:</td><td><ul><li>Map coordinate filters</li><li>Blended data sources</li><li>Data sources with parameters</li><li>Data sources that don't support COUNTD or COUNT(DISTINCT ...) syntax, such as Access.</li><li>Filters on aggregate measures</li><li>Analytics objects (any of the items listed in the <a href="https://help.tableau.com/current/pro/desktop/en-gb/environ_workspace_analytics_pane.htm" target="_blank">Analytics pane</a>)<br></li><li>Disaggregated measures<br></li></ul></td></tr><tr><td><p>Explain Data can't be run if you select:</p></td><td><ul><li>Multiple marks</li><li>Axis</li><li>Legend</li><li>Grand total</li><li>Trend line or reference line</li><li>A mark in a view that contains a very low number of marks</li></ul></td></tr><tr><td>Explain Data can't be run when the measure to be used for an explanation:</td><td><ul><li>Isn't aggregated using SUM, AVG, COUNT, COUNTD</li><li>Is a table calculation</li><li>Is used in measure values</li></ul></td></tr><tr><td><p>Explain Data can't offer explanations for a dimension when it is:</p></td><td><ul><li>A calculated field</li><li>A parameter</li><li>Used in Measure Names and Measure Values</li><li>A field with more than 500 unique values. Dimensions with more than 500 unique values will not be considered for analysis.</li></ul></td></tr></tbody></table>