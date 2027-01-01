---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 313c7231488232ee46a865758863f53a9dedb029223b6b935655034a623ae266
title: Create Programs and Derive Forecasts from Customers’ Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_user_workflow_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_user_workflow_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e4db5ae8e4535255f121c110d5975dbeb5ae3b5c9242bc3a7e93be863f71bba
description: These high-level steps define the program manager workflow with Program Based Business.
products:
  - Manufacturing
release: "264"
---
# Create Programs and Derive Forecasts from Customers’ Forecasts

These high-level steps define the program manager workflow with Program Based Business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Program Based Business Program Manager workflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_program_manager_workflow.png)

1. Define manufacturing programs. See [Create a Manufacturing Program](https://help.salesforce.com/s/articleView?id=ind.pbb_create_manufacturing_program_task.htm&release=264.0.0&type=5 "Account managers can easily create customer-specific programs using program templates.").
2. Create Advanced Account Forecast Set Uses. See [Create an Advanced Account Forecast Set Use](https://help.salesforce.com/s/articleView?id=ind.pbb_create_forecast_set_use_task.htm&release=264.0.0&type=5 "Use the Advanced Account Forecast Set Use object to associate the program forecast set with an object record whose data is used when generating forecasts. For example, select a manufacturing program as the Forecast Context to base forecasts on those records. Create two forecast set uses, one for the manufacturing program and one for the program variant. The forecast set use for manufacturing program components is created when your admin runs the Data Processing Engine definitions.").
3. Import forecast using CSV files. See [Create a .CSV File](https://help.salesforce.com/s/articleView?id=ind.pbb_csv_template_guidelines.htm&release=264.0.0&type=5 "Follow these guidelines when you prepare a .csv file for import.") and [Import Data From a .CSV File](https://help.salesforce.com/s/articleView?id=ind.pbb_csv_import_task.htm&release=264.0.0&type=5 "Import data from a .csv file into a target object. Use this data to calculate supplier component forecasts, but only after you run data processing engine templates.").
4. Create relationships between customer products and manufacturing supplier products. See [Create Relationships Between Customer Products and Supplier Products](https://help.salesforce.com/s/articleView?id=ind.pbb_create_relationships_task.htm&release=264.0.0&type=5 "Associate your products with your customer’s products by creating relationships.").
5. View forecasts and make adjustments. See [View Program Based Business Forecasts](https://help.salesforce.com/s/articleView?id=ind.pbb_user_view_forecasts.htm&release=264.0.0&type=5 "View forecasts for your manufacturing programs. You can view manufacturing program, manufacturing program variant, and manufacturing program component forecasts."), [Filter Manufacturing Program Forecasts](https://help.salesforce.com/s/articleView?id=ind.pbb_user_filter_records.htm&release=264.0.0&type=5 "You can filter the manufacturing program forecast records by dimensions and by time period."), and [Make Adjustments to Manufacturing Program Component Forecasts](https://help.salesforce.com/s/articleView?id=ind.pbb_user_forecast_adjustments.htm&release=264.0.0&type=5 "You can adjust the component forecast values during the adjustment period defined by the admin for your user profile.").

- **[Create a Manufacturing Program](https://help.salesforce.com/s/articleView?id=ind.pbb_create_manufacturing_program_task.htm&release=264.0.0&type=5)**  
    Account managers can easily create customer-specific programs using program templates.
- **[Create an Advanced Account Forecast Set Use](https://help.salesforce.com/s/articleView?id=ind.pbb_create_forecast_set_use_task.htm&release=264.0.0&type=5)**  
    Use the Advanced Account Forecast Set Use object to associate the program forecast set with an object record whose data is used when generating forecasts. For example, select a manufacturing program as the Forecast Context to base forecasts on those records. Create two forecast set uses, one for the manufacturing program and one for the program variant. The forecast set use for manufacturing program components is created when your admin runs the Data Processing Engine definitions.
- **[Prepare a CSV File for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_csv_file_import.htm&release=264.0.0&type=5)**  
    Manufacturing suppliers across industries work closely with their customers to supply the products and components needed to manufacture equipment.
- **[Create Relationships Between Customer Products and Supplier Products](https://help.salesforce.com/s/articleView?id=ind.pbb_create_relationships_task.htm&release=264.0.0&type=5)**  
    Associate your products with your customer’s products by creating relationships.
- **[View Program Based Business Forecasts](https://help.salesforce.com/s/articleView?id=ind.pbb_user_view_forecasts.htm&release=264.0.0&type=5)**  
    View forecasts for your manufacturing programs. You can view manufacturing program, manufacturing program variant, and manufacturing program component forecasts.
- **[Filter Manufacturing Program Forecasts](https://help.salesforce.com/s/articleView?id=ind.pbb_user_filter_records.htm&release=264.0.0&type=5)**  
    You can filter the manufacturing program forecast records by dimensions and by time period.
- **[Make Adjustments to Manufacturing Program Component Forecasts](https://help.salesforce.com/s/articleView?id=ind.pbb_user_forecast_adjustments.htm&release=264.0.0&type=5)**  
    You can adjust the component forecast values during the adjustment period defined by the admin for your user profile.