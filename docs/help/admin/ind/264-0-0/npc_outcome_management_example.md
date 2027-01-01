---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34fb0bf4eb93f4a6aafd6de8bdc3c87139bab21e14fdfab97e6f553281eb90f7
title: Nonprofit Cloud Use Case for Outcome Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/npc_outcome_management_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.npc_outcome_management_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 629c84e4536247ae95abce7350ab26dc6119e188b919aa0cac359f8615f4f3b5
description: Review a Nonprofit Cloud example use case to learn how a workforce development organization maps their logic model to Outcome Management and layers on Indicators to measure their outcomes.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Nonprofit Cloud Use Case for Outcome Management

Review a Nonprofit Cloud example use case to learn how a workforce development organization maps their logic model to Outcome Management and layers on Indicators to measure their outcomes. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud and Nonprofit Cloud for Grantmaking. <a href="https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

A workforce development organization is trying to achieve these outcomes:

- Increase household income.
- Increase household savings.
- Increase financial literacy.

The organization is running these programs with an aim to achieve their outcomes:

- Job Skills Training program.
- Financial Literacy program.

To successfully report to stakeholders about their successes, they want to:

- Track the programs they’re running to achieve these outcomes. They use outcome activities to connect the programs they’re running to their different outcomes.
- Track that their program performance (aka outputs) to ensure their programs are being delivered as planned.
- Track whether the work they’re doing is achieving their intended outcomes. They use indicator definitions, indicator assignments, indicator performance periods, and indicator results to measure how effectively their work is supporting their desired outcomes.

They hope that their programs achieve the outcomes to increase income and savings. Their Financial Literacy program is geared toward helping them achieve the outcome to increase financial literacy. Here’s what their program tracking looks in Outcome Management:

- Outcome: Increase Household Income.
    - Outcome Activity that connects the outcome to the Job Skills Training program.
    - Outcome Activity that connects the outcome to the Financial Literacy program.
- Outcome: Increase Household Savings.
    - Outcome Activity that connects the outcome to the Job Skills Training program.
    - Outcome Activity that connects the outcome to the Financial Literacy program.
- Outcome: Increase Financial Literacy.
    - Outcome Activity that connects the outcome to the Financial Literacy program.

To track their program performance (also commonly known as outputs), the organization sets up indicator definitions and indicator assignments to monitor their outputs. 

- Job Skills Training program.
    - Indicator Assignment: connects this program to an indicator definition that tracks the number of participants who completed the program.
    - Indicator Performance Periods: tracks monthly targets values for the number of participants who completed the program.
    - Indicator Results: captures the number of participants who completed the program each month.
- Financial Literacy program.
    - Indicator Assignment: connects this Program to an indicator definition that tracks the attendance rate for this program.
    - Indicator Performance Periods: tracks monthly target values for the attendance rate.
    - Indicator Results: captures the aggregate attendance rate each month.

All data to measure whether they achieve results is collected through assessments of program participants. Here’s how they set up their indicator definitions and indicator assignments to measure if their activities help them achieve their outcomes:

- Outcome: Increase Household Income
    - Indicator Assignment: connects this outcome to an indicator definition that tracks the percent of households that increase their income by more than 10%.
    - Indicator Performance Periods: tracks quarterly baseline and target values for the desired percent increase in households that experienced a 10% increase in household income.
    - Indicator Results: captures aggregated results from the program participant assessments from each quarter.
- Outcome: Increase Financial Literacy
    - Indicator Assignment: connects this outcome to an indicator definition that tracks percent of participants that score 70% or better on a financial literacy assessment.
    - Indicator Performance Periods: tracks quarterly baseline and target values for the desired percent increase in participants that scored 70% or better on a financial literacy assessment.
    - Indicator Results: captures aggregated assessment results that were 70% or better from each quarter.

#### See Also

- [Map Your Impact Strategy to Outcome Management](https://help.salesforce.com/s/articleView?id=ind.outcome_management_map_impact_strategy.htm&release=264.0.0&type=5 "Outcome Management defines, measures, and evaluates an organization’s outcome strategy in one place. Learn how to make a measurable and actionable impact strategy with Outcome Management.")