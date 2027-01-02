---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2994f76f66657a1a986a2ba6010f6cc0b81ccc635da351ca217946ab1fa7edd
title: Filters and Level of Detail Expressions
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/calculations_calculatedfields_lod_filters.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/calculations_calculatedfields_lod_filters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5bfb5440d50e599497ba13319b11ef1e1776ac0cd6f090fd830dfb1fb6daf8f5
description: Understand where Level of Detail expressions are evaluated in Tableau's order of filters.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Skip to main content](#main-content)

# Filters and Level of Detail Expressions

There are several different kinds of filters in Tableau and they get executed in the following order from top to bottom.

![A list of filter types includes extract, data source, context, dimension, measure, and table calculation filters. ](/tableau/current/en-us/public/desktop/en-us/Img/calculations_lod_filters.png)

The text on the right shows where level of detail expressions are evaluated in this sequence.

Extract Filters (in orange) are only relevant if you're creating a Tableau Extract from a data source. Table calculations filters (dark blue) are applied after calculations are executed and therefore hide marks without filtering out the underlying data used in the calculations.

If you're familiar with SQL, you can think of measure filters as equivalent to the HAVING clause in a query, and dimension filters as equivalent to the WHERE clause.

FIXED calculations are applied before dimension filters, so unless you promote the fields on your Filter shelf to [Use Context Filters](https://help.tableau.com/current/public/desktop/en-us/filtering_context.htm), they will be ignored. For example, consider if you have the following calculation on one shelf in a view, along with \[State\] on a different shelf:

`SUM([Sales]) / ATTR({FIXED : SUM([Sales])})`

This calculation will give you the ratio of a state's sales to total sales.

If you then put \[State\] on the Filters shelf to hide some of the states, the filter will affect only the numerator in the calculation. Since the denominator is a FIXED level of detail expression, it will still divide the sales for the states still in the view against the total sales for all states—including the ones that have been filtered out of the view.

INCLUDE and EXCLUDE level of detail expressions are considered after Dimension filters. So if you want filters to apply to your FIXED level of detail expression but don't want to use Context Filters, consider rewriting them as INCLUDE or EXCLUDE expressions.