---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1ccab289c1bcc220b13221a097380ee4ae3e013535c995b712ded196795dbfe
title: Manage Sales Agreements Actuals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_actuals_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_actuals_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dee14ef152f586a23363136e396c27a42f9f25b0a25f47d0c4ccb5c58536f304
description: With sales agreements, sales teams can track the actual revenue and quantity values, or actuals, from fulfilled orders. Sales teams can compare actuals with planned revenue and quantity values to track customer compliance with sales agreements.
products:
  - Manufacturing
release: "264"
---
# Manage Sales Agreements Actuals

With sales agreements, sales teams can track the actual revenue and quantity values, or actuals, from fulfilled orders. Sales teams can compare actuals with planned revenue and quantity values to track customer compliance with sales agreements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[How Are Sales Agreement Actuals Calculated?](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_actuals_reference.htm&release=264.0.0&type=5)**  
    A daily automated process derives and calculates sales agreement actuals from orders, from orders associated with contracts, or from quantities imported from external systems. Users can also manually recalculate the actuals of an activated sales agreement.
- **[Create Orders to Calculate Sales Agreement Actuals](https://help.salesforce.com/s/articleView?id=ind.sa_user_directorders_task.htm&release=264.0.0&type=5)**  
    If the actual quantities are automatically calculated from direct orders, create orders from the related list of a sales agreement record. A daily run automated process derives the product quantity fulfilled in each activated order, and then updates that quantity in the sales agreement.
- **[Create Orders Associated with Contracts to Calculate Sales Agreement Actuals](https://help.salesforce.com/s/articleView?id=ind.sa_user_contractorders_task.htm&release=264.0.0&type=5)**  
    To derive sales agreement actual values from orders associated with contracts, create a sales agreement with the actuals calculation mode as Automatically from orders through contracts. Create orders and contracts that are related to the sales agreement. A daily automated process derives the product quantity fulfilled in each active order, and updates the actual quantity in the sales agreement.
- **[Import Data to Update Sales Agreement Actuals](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_actuals_api_external.htm&release=264.0.0&type=5)**  
    Update the actuals of sales agreements by importing product quantity data in bulk from external systems. If your company stores order, contract, and proof-of-sale information in external systems, your admin can configure the sales agreement actuals to be calculated manually in the Sales Agreement settings in Setup.
- **[Data Processing Engine Template for Calculating Actuals in Sales Agreements](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_calculate_actuals_dpe.htm&release=264.0.0&type=5)**  
    Use the data processing engine template for Sales Agreements to calculate the actual revenue and quantity for sales agreements based on the sales data that's stored in order records, transaction journal records, or custom object records. Clone and use the template as is, or customize it to suit your unique needs.

#### See Also

- [Calculate Actuals for Sales Agreements Using the Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.mfg_actuals_dpe_parent.htm&release=264.0.0&type=5 "The Calculate Actuals Using Data Processing Engine prebuilt app helps you automatically calculate actual quantity and actual revenue of sales agreements using a Data Processing Engine definition. You can calculate actual quantities and revenues for past, current, and future schedules of one or more sales agreements. You can also specify the status of orders that are considered for the calculation. You can also schedule the calculation via a predefined scheduled flow, and customize the actuals calculation logic by customizing the predefined Data Processing Engine template.")