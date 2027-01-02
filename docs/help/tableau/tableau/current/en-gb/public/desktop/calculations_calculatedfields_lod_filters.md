---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03b65a03ba4ef7e0be9084392188d32e45dce4def3733cc63ae5449518f1891f
title: Filters and Level of Detail Expressions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/calculations_calculatedfields_lod_filters.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/calculations_calculatedfields_lod_filters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0e6aa7de4eb1d753e4955554729be5dd66da4a8fbd2abca7ada3b1af3cbfed8
description: Understand where Level of Detail expressions are evaluated in Tableau's order of filters.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Skip to main content](#main-content)

# Filters and Level of Detail Expressions

There are several different kinds of filters in Tableau. These are executed in the following order, from top to bottom.

![A list of filter types includes extract, data source, context, dimension, measure and table calculation filters. ](/tableau/current/en-gb/public/desktop/en-gb/Img/calculations_lod_filters.png)

The text on the right shows where level of detail expressions are evaluated in this sequence.

Extract Filters (in orange) are only relevant if you’re creating a Tableau Extract from a data source. Table calculations filters (dark blue) are applied after calculations are executed and therefore hide marks without filtering out the underlying data used in the calculations.

If you’re familiar with SQL, you can think of measure filters as equivalent to the HAVING clause in a query, and dimension filters as equivalent to the WHERE clause.

FIXED calculations are applied before dimension filters, so unless you promote the fields on your Filter shelf to [Use Context Filters](https://help.tableau.com/current/public/desktop/en-gb/filtering_context.htm), they will be ignored. For example, consider if you have the following calculation on one shelf in a view, along with \[State\] on a different shelf:

`SUM([Sales]) / ATTR({FIXED : SUM([Sales])})`

This calculation will give you the ratio of in-state sales to total sales.

If you then put \[State\] on the Filters shelf to hide some of the states, the filter will affect only the numerator in the calculation. Since the denominator is a FIXED level of detail expression, it will still divide the sales for the states still in the view against the total sales for all states – including the ones that have been filtered out of the view.

INCLUDE and EXCLUDE level of detail expressions are considered after Dimension filters. So if you want filters to apply to your FIXED level of detail expression but don’t want to use Context Filters, consider rewriting them as INCLUDE or EXCLUDE expressions.