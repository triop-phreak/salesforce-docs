---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 656c2ed72815930fe776b06a7546aa312968f3a0fbf851544f3ba4687873b24b
title: "Profit Analysis: Process Frequency"
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-manager/dashboard-widgets-profitanalysis-processfrequency.md
canonical_url: https://docs.mulesoft.com/rpa-manager/dashboard-widgets-profitanalysis-processfrequency
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9a8368d7726a89cfc66472ec38ed2b9679fa32cd6476bc5770f7ab49b7959d85
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
---
product: RPA Manager
---

# Profit Analysis: Process Frequency

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The widget **Profit Analysis: Process Frequency** shows how often a process has been executed
productively within a specific interval compared to its previous frequency of execution.

You can see at a glance whether a process can be executed more frequently by an bot or by a human
employee, and to what extent the frequencies differ.

## Data Representation

The execution duration of the individual configurations is shown as a line chart. A colored line
corresponds to a configuration.

The time interval is shown on the X axis, the execution duration of the individual runs is shown in
seconds on the Y axis.

The manual execution duration in seconds is represented by a horizontal red line.

You can see the exact data if you hover the mouse over any point.

If, in the evaluation of the Process, a value is entered under **Frequency per month**, this is
displayed as a red line in the graphic.

If you drag the mouse over a bar, you can see the exact number of Process executions on this day or
in this month.

If the display interval is less than one month, the value **Frequency per month** is divided by 30
to enable a comparison of the execution frequency of individual days.

If the display interval is more than one month, the execution frequencies for each month are
aggregated to enable a comparison of the monthly values.

## Configuration

You can select an individual process, whose execution frequency is to be displayed, from the
drop-down list.

The processes are displayed below their category. Categories and processes are sorted
alphabetically.

You can only select from those processes for which you are a member of the process team. Other
processes are not displayed.

## Drill-down

This widget does not contain any drill-down data.
