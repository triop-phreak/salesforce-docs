---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea158d10f9e772ad4f931a73725675c9f4c1399081c1fc78788f5c4d0c27358f
title: Format Fields and Field Values with XMD
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi_dev_guide_xmd/guides/concept/bi-xmd-formatting-dataset-fields-and-values.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-formatting-dataset-fields-and-values.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80abe30f3344dabaf58ce47602721203f6034e29d6adccbba9453adf51994abf
products:
  - CRM Analytics
---

# Format Fields and Field Values with XMD

These topics explore some common uses of XMD. Almost all of the XMD functionality is now supported in the UI for CRM Analytics dashboards and lenses.

**note:** Data 360 objects (DMOs, DLOs, and CIOs) support a subset of these capabilities: column rename, column value rename, and custom chart colors. For an overview of XMD support across all data source types, see [Extended Metadata (XMD) Overview](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-intro.md).

- **[Change Display Labels for Dataset Fields and Values](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-change-labels.md)**


    When you change display labels for fields and values, the changes affect only the appearance in the UI. The changes don’t alter the underlying data stored in the dataset or the API names of the fields.

- **[Hide Dataset Fields from Lens and Dashboard](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-show-dataset-fields.md)**


    By default, all dataset fields are available in the UI. But you can hide fields so that users can’t select them when building queries and dashboards.

- **[Format Measures](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-format-currency.md)**


    You can apply letters or symbols before or after the numeric value, such as for currency, perform decimal rounding, and add grouping and decimal separators.

- **[Multiply Measures by a Fixed Amount](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-multiply-by-fixed-amount.md)**


    You can multiply the values of a measure or derived measure by a fixed amount. For example, you can use the multiplier to convert a field’s decimal values to percents.

- **[Change the Label for the Row Count Measure](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-change-count-measure.md)**


    When you add a row count measure, it appears as “Count of Rows” by default. You can change this label to whatever you want.

- **[Change Chart Colors for Dimension Values](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-change-chart-colors.md)**


    You can customize the colors of dimension values in a stacked bar, stacked column, or stacked waterfall chart. If you specify one measure and two groups, you can also customize the color for donut, funnel, treemap, stacked pyramid, line, and timeline charts.

- **[Add Actions to Dimensions](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-add-record-level-actions.md)**


    Set up record-level actions on a dimension so that dashboard viewers can perform actions directly from a CRM Analytics chart or table. Each action applies to a single Salesforce record, such as creating a task for an opportunity record. You can also create an action to open the Salesforce record or a URL.

- **[Change the Default Fields for a Values Table](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-xmd-values-table-set-default-fields.md)**


    When you create a values table, particular dataset fields are shown by default. When the fields are sorted in alphabetical order, which includes dates, the table shows the first five measures and first five dimensions. You can change the default fields by editing the XMD.

- **[Format the Results of a Query with Multiple Datasets](https://developer.salesforce.com/docs/analytics/bi-dev-guide-xmd/guide/bi-dashboards-steps-multidataset-xmd.md)**


    When a query has multiple datasets, the query results are formatted using the XMD of the first loaded dataset.
