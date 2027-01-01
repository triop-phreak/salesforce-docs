---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45c5a3794e14c4c247a024bdb95a284ce50b792f8006a51baea20526b768ac63
title: Import Data to Update Sales Agreement Actuals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_actuals_api_external.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_actuals_api_external.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c805d8cfa79427f0874ca822d11228f829ceeb4e1e5ed08d95d216e51f6c6ea
description: Update the actuals of sales agreements by importing product quantity data in bulk from external systems. If your company stores order, contract, and proof-of-sale information in external systems, your admin can configure the sales agreement actuals to be calculated manually in the Sales Agreement settings in Setup.
products:
  - Manufacturing
release: "264"
---
# Import Data to Update Sales Agreement Actuals

Update the actuals of sales agreements by importing product quantity data in bulk from external systems. If your company stores order, contract, and proof-of-sale information in external systems, your admin can configure the sales agreement actuals to be calculated manually in the Sales Agreement settings in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To manually update sales agreement actuals, admins must specify the Manually using API upload option in the Actuals Calculation section on the Sales Agreement settings in Setup.

The Sales Agreement Product Schedules object stores the planned and actual values of various quantity and revenue metrics for a product or a category for a particular schedule of a sales agreement. You can use various data integration and transfer methods to update the Actual Quantity and Actual Amount field values for Sales Agreement Product Schedule records. A daily scheduled job that runs at 1:00 AM in your Salesforce org’s time zone refreshes the relevant information in sales agreements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note To update the actuals of sales agreements, you must be assigned the Edit Actual Quantity of Sales Agreements Products General user permission.

Use these methods to update the actuals of sales agreements in your org.

## Transfer Data from CSV Files

If your partners share proof-of-sales and transaction information in CSV files, use the ProcessCSV Flow action to transfer the records either to a custom object or directly to the Sales Agreement Product Schedules object.

## Transfer Data from External Systems

If you use external systems to store orders and contracts, such as enterprise resource planning solutions, use integration tools to transfer data to the Sales Agreement Product Schedules object. You can use Bulk API or Data Loader to transfer the data.

#### See Also

- [Choose How Sales Agreement Actuals Are Calculated By Default](https://help.salesforce.com/s/articleView?id=ind.sa_admin_actualscalc_task.htm&release=264.0.0&type=5 "Define how actuals are calculated and updated by default in all sales agreements in your Salesforce org. Sales agreements actuals can be derived from orders, from orders associated with contracts, or from data imported from external systems. You can also give users the permission to change how the actuals of specific sales agreements are calculated. Users can also manually update the actual quantities of products for every schedule when a sales agreement is active.")
- [Recalculate Actuals for Sales Agreement Terms](https://help.salesforce.com/s/articleView?id=ind.sa_user_manualrecalculate_task.htm&release=264.0.0&type=5 "Recalculate actuals on the Agreement Terms tab of an active sales agreement with a single click. The recalculation process derives product quantities from all associated orders that are fulfilled from the last recalculation date, and updates the sales agreement.")
- [How Are Sales Agreement Actuals Calculated?](https://help.salesforce.com/s/articleView?id=ind.mfg_sa_actuals_reference.htm&release=264.0.0&type=5 "A daily automated process derives and calculates sales agreement actuals from orders, from orders associated with contracts, or from quantities imported from external systems. Users can also manually recalculate the actuals of an activated sales agreement.")
- [Salesforce Developers: Salesforce Data Loader](https://developer.salesforce.com/tools/data-loader)