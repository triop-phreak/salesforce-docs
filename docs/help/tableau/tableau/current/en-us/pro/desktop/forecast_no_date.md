---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7337b073018fdc0bff432be2721fe0ee0e7e534b3511b15c0bf97d02c3fcdb07
title: Forecasting When No Date is in the View
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e14cb2c3ab5f60c3d68d90fcbefdd28510816514963e4e79b2341940bdc7a0bb
description: Understand how Tableau forecasts when no date dimension is in the view.
products:
  - Tableau Desktop
  - Tableau Public
---
[Skip to main content](#main-content)

# Forecasting When No Date is in the View

If a valid date is not in the view, Tableau will look for a dimension in the view that has integer values. If it finds such a dimension it will use that to forecast additional values for measures in the view. As with a date, when an integer dimension is selected to order the measures to be forecast, it is no longer used to partition the data. If there is more than one such integer dimension, Tableau will go in this order:

- An integer dimension on the Columns shelf. If there is more than one such dimension, it will use the first one (farthest to the left on the shelf).
- An integer dimension on the Rows shelf.
- An integer dimension on the Pages shelf.
- An integer dimension on the Marks card.

When Tableau is using an integer dimension to forecast, the Forecast Option and Forecast Description dialog boxes will automatically specify that forecasting is aggregating by periods:

![A dialog box with options to set forecast duration, source data aggregation, and forecast model.](/tableau/current/en-us/pro/desktop/en-us/Img/forecast_integer1.png)