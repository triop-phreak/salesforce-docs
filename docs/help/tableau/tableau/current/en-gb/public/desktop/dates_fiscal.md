---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55987e2902538461c14c20cb51ff738662415022ca631631cd787b6b5590b19f
title: Tax Dates
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/dates_fiscal.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/dates_fiscal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b6f85e960866729f1cd98d12245b0a1d5c07060a841cdeac4b1b802913735453
description: Display dates using fiscal-year equivalents by setting a fiscal year start month on the data source.
products:
  - Tableau Desktop
  - Tableau Public
---
[Skip to main content](#main-content)

# Tax Dates

In some situations, a date field needs to be expressed in terms of an organisation's fiscal year. Calendar years run from 1st January until 31st December, but an organisation’s fiscal year might start in a different month. For example, a company’s fiscal year might run from 1st June through 31st May. In such cases, it’s appropriate to display some date values in a view using fiscal equivalents (Fiscal Year, Fiscal Quarter and Fiscal Week Number) rather than their calendar equivalents.

To set the fiscal year start month for a data source, follow these steps:

1. Right-click (Control-click on Mac) the data source in the Data pane to open the Date Properties dialog box.
2. Set the Fiscal year start field to the appropriate month.

For each date dimension, you set the fiscal year start-month separately. In the Data pane, right-click a date dimension (Ctrl-click on Mac), and select Default Properties > Fiscal Year Start.

Whether a given level of a date dimension is affected by the use of the Fiscal Calendar depends on the specific case.

<table class="table--plain"><thead><tr><th>Date Level</th><th>When Converted to Fiscal</th></tr></thead><tbody><tr><td>Year</td><td>Reflects the fiscal year. For example, if <span class="uicontrol">Fiscal year start</span> is set to April, the year for the date 1  June 2004 would be shown as FY 2005.</td></tr><tr><td>Quarter</td><td><p>The Quarter reflects the fiscal quarter. For example, if <span class="uicontrol">Fiscal year start</span> is set to April, the quarter for the date 1 June 2004 would be Q1.</p></td></tr><tr><td>Month</td><td>No change in behaviour. The calendar month is the same as the fiscal month.</td></tr><tr><td>Day</td><td>No change in behaviour. The calendar day is the same as the fiscal day.</td></tr><tr><td>Hour</td><td>No change in behaviour. The calendar hour is the same as the fiscal hour.</td></tr><tr><td>Minute</td><td>No change in behaviour. The calendar minute is the same as the fiscal minute.</td></tr><tr><td>Second</td><td>No change in behaviour. The calendar second is the same as the fiscal second.</td></tr><tr><td>Week Number</td><td><p>The Week Number reflects the fiscal week number. For example, if <span class="uicontrol">Fiscal year start</span> is set to April, the week number for the date 1 April 2004 would be 1.</p></td></tr><tr><td>Weekday</td><td>No change in behaviour. The calendar weekday is the same as the fiscal weekday.</td></tr><tr><td>MM/YYYY</td><td>No change in behaviour. This date format always displays calendar dates, even when a fiscal year has been assigned.</td></tr><tr><td>M/D/Y</td><td>This date format always displays Calendar dates, even when a fiscal year has been assigned.</td></tr></tbody></table>

The only date levels that explicitly indicate that the fiscal calendar is in use are the Year and Quarter level. Specifically, fiscal years and quarters are shown with the FY prefix. This is not true for fiscal months or week numbers, however, which are not shown with any special fiscal markings.

Fiscal year designations for any given date dimension are applied to all instances of the field in the Tableau workbook. Fiscal dates can only be applied to dimensions in a relational data source.

Fiscal year formatting is applied to all date formats that include a year, or a year and a quarter. In particular, if you apply a custom date format, and only use the “y” and “q” placeholders, then `FY` will be prepended to each year.

## Date Levels

When a date dimension is using a fiscal calendar, only the following date parts and truncations present in the view will reflect the fiscal calendar:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><b>Date part or truncation</b></td><td><b>When using a fiscal calendar</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Year date part</td><td><span class="uicontrol">Fiscal year start</span> is set to April, the year for the date 1 June 2004 would be shown as FY 2005.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Quarter date part</td><td><span class="uicontrol">Fiscal year start</span> is set to April, the quarter for the date 1 June 2004 would be Q1.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Week Number date part</td><td><span class="uicontrol">Fiscal year start</span> is set to April, the week number for the date 1 April 2004 would be 1.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Year date truncation</td><td><span class="uicontrol">Fiscal year start</span> is set to May, the date 1 June 2004 would become 1 May 2004.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Quarter date truncation</td><td><span class="uicontrol">Fiscal year start</span> is set to July, the date 1 June 2004 would become 1 April 2004.</td></tr></tbody></table>