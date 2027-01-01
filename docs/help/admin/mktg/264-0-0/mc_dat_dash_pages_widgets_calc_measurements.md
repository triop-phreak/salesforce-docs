---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e6c320fe717c8c5e1f47c2797a36ce96a620bf5eef57ab5b86d299650cf7b1b
title: Calculated Measurements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_dash_pages_widgets_calc_measurements.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_dash_pages_widgets_calc_measurements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dc85ccb5af7ce57214a53e2e92e14abc82738f9454ae6b1910d2e1d3bb2a2d0
description: Calculated measurements are numerical custom calculations that you can create on top of your existing data. You can create calculated fields from the widget editor, referencing dimensions and measurements, as well as functions and operators.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Calculated Measurements

Calculated measurements are numerical custom calculations that you can create on top of your existing data. You can create calculated fields from the widget editor, referencing dimensions and measurements, as well as functions and operators.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports Advanced</td></tr></tbody></table>

Calculated measurements can be a simple mathematical expression that generates a calculation, or they can be a body of code with advanced conditioning and logic. You can use calculated measurements in dashboards, reports, or pivot tables.

**Use Case**

You want to calculate the key performance indicators (KPIs) in Intelligence Reports for Engagement, using a different formula. For example, in Intelligence Reports, the Email Open Rate is calculated by dividing the Unique Email Opens by the Email Deliveries. With calculated measurements, you can create another version of the Email Open Rate that uses the Email Sends as the denominator instead of the Email Deliveries. You can also create your own KPIs, in addition to the preconfigured measurements in Intelligence Reports using Calculated Measurements.

- **[Create a Calculated Measurement](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_dash_pages_widgets_calc_measure_create.htm&release=264.0.0&type=5)**  
    Create calculated measurements on top of existing data so you can refer to them in other tabs. You can also create calculated measurements from a widget on a dashboard page. Calculated measurements created from widgets appear in the calculated measurements section in the Setup tab.
- **[Calculated Measurement Functions](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_calc_measurement_functions.htm&release=264.0.0&type=5)**  
    Use functions when creating a calculated measurement in Intelligence Reports Advanced to make your functions more dynamic.
- **[Calculated Measurements Use Cases](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_setup_meas_mgmt_use_case.htm&release=264.0.0&type=5)**  
    Use these examples when creating calculated measurements to easily create fields. Each example contains an explanation with a code sample.
- **[Find and Replace Calculated Measurements](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_setup_meas_mgmt_find.htm&release=264.0.0&type=5)**  
    You can use the find and replace function to search for a specific measurement. Then, you can edit and replace the edited measurement across your entire business unit without finding every location where the calculated measurement is used. This feature is especially useful when creating a calculated measurement that is meant to replace an existing measurement across your business unit.