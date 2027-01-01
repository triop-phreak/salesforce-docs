---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87e0edb4bcba4e095e952a97f9e5b568b18f8252d7c6b109a32bb66a1e6cd3f8
title: Calculated Dimensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_dash_pages_widgets_calc_dim.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_dash_pages_widgets_calc_dim.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ec97404c457928c33c6a4de20eb011de97613e29ef39a57cd69543792532461
description: Calculated Dimensions are non-numerical fields or dimensions that you can create on top of your existing data. Calculated dimensions don’t exist physically in the database. Rather, each calculated dimension represents a query that can be referenced to from any report, pivot table, and dashboard page.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Calculated Dimensions

Calculated Dimensions are non-numerical fields or dimensions that you can create on top of your existing data. Calculated dimensions don’t exist physically in the database. Rather, each calculated dimension represents a query that can be referenced to from any report, pivot table, and dashboard page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports Advanced</td></tr></tbody></table>

You can create a calculated dimension from the widgets in the dashboard pages, and there are many functions you can use. Maintenance is easy and flexible. And any change you make in the calculated dimension is automatically applied wherever it’s used across your workspace.

You can use calculated dimensions to:

- Consolidate dimensions – If you have dimensions that display long names, such as email addresses, use the IF function to extract the name of the email without manipulating the actual data that you bring into Intelligence Reports.
    
    For example: `IF([Email_Domain] contains 'hotmail.autonto.com', ‘Hotmail’])`
- Remove unwanted characters – If a dimension value includes characters that you want to extract, use the Extract() function. Allowing you to extract the substring, at the given position, after splitting by the given delimiter.
    
    For example, `EXTRACT([Email_Name],'-',0)` extracts the email name.

- **[Create a Calculated Dimension](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_setup_calc_mgmt_create.htm&release=264.0.0&type=5)**  
    Create calculated dimensions on top of existing data so you can refer to them from different tabs. You can also create calculated dimensions from a widget on a dashboard page. Calculated dimensions created from widgets appear in the calculated dimension part of the Setup tab.
- **[Calculated Dimension Functions](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_dash_pages_widgets_calc_dim_funcs.htm&release=264.0.0&type=5)**  
    You can use Functions when creating calculated dimensions.
- **[Calculated Dimensions Use Cases](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_setup_calc_mgmt_use_case.htm&release=264.0.0&type=5)**  
    Use these examples when creating calculated dimensions in Intelligence Reports Advanced to easily create fields. Each example contains an explanation with a code sample.
- **[Find and Replace Calculated Dimensions](https://help.salesforce.com/s/articleView?id=mktg.mc_dat_setup_calc_mgmt_find.htm&release=264.0.0&type=5)**  
    You can use the find and replace function to search for a specific dimension, edit and replace the edited dimension across your entire business unit. You can do this without searching for the location of the calculated dimension, which is especially useful when creating a calculated dimension that is meant to replace an existing dimension.