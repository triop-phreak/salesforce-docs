---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a6c2043410aaa3b9949c1b25e16db143a8c358d300045066dea91a7bc9a4ca5
title: Annual Emissions Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_manage_the_annual_emissions_inventory.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_manage_the_annual_emissions_inventory.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 968ad9d55de9fd5f3dfa8d369e38b9fe6c5c75d8e9d3464f2d862572ec763d1d
description: An emissions inventory is the accounting of emissions from multiple emissions sources for a specific period. An accurate emissions inventory serves as a strong foundation to report your carbon footprints and generate precise short-term and long-term targets. You can aggregate emissions across your company’s assets and procurement activities for a year to provide the total annual emissions inventory. We recommend having a full year’s carbon emissions data to set your emissions inventory.
products:
  - Net Zero
release: "264"
---
# Annual Emissions Inventory

An emissions inventory is the accounting of emissions from multiple emissions sources for a specific period. An accurate emissions inventory serves as a strong foundation to report your carbon footprints and generate precise short-term and long-term targets. You can aggregate emissions across your company’s assets and procurement activities for a year to provide the total annual emissions inventory. We recommend having a full year’s carbon emissions data to set your emissions inventory.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

You calculate the emissions inventory using your carbon footprint records in Net Zero Cloud. See [Manage Your Carbon Footprint](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_footprint.htm&release=264.0.0&type=5 "To measure a carbon footprint, Net Zero Cloud employs energy usage records for an asset or a business activity, usually for the calendar or fiscal year. If you’re missing data for any reporting period, you can fill the gaps manually or use system estimates."). To aggregate the emissions from a carbon footprint, make sure that the Reporting Year, Footprint Stage, and Annual Emissions Inventory fields in the carbon footprint record are filled out.

- **[Create an Annual Emissions Inventory](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_an_annual_emissions_inventory.htm&release=264.0.0&type=5)**  
    An annual emissions inventory aggregates emissions from carbon footprint records. You can create one annual emissions inventory record for an account for a specific year.
- **[Associate Footprints to an Annual Emissions Inventory](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_associate_footprints_to_annual_emissions_inventory.htm&release=264.0.0&type=5)**  
    Enhance your inventory calculations by relating carbon footprints to the annual emissions inventory in bulk and by selecting the footprint stages of the carbon footprints. Only the carbon footprints in the stages that you select are associated with the inventory.
- **[Lock Annual Emissions Inventory Records](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_lock_record_emissions_inventory.htm&release=264.0.0&type=5)**  
    Lock annual emissions inventory records to prevent changes, exclude them from recalculations, and to ensure governance of your sustainability data. When you lock a record, all its related child records are also locked.
- **[Recalculate an Annual Emissions Inventory](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_recalc_emissions_inventory.htm&release=264.0.0&type=5)**  
    Recalculate your emissions inventory records when you update your data. When you recalculate an inventory record, all its related child records are also recalculated. The amount of time needed to recalculate depends on the number of records that you have in Net Zero Cloud. Salesforce recommends that you run a full recalculation overnight or on a weekend.
- **[Inventory Calculations](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_is_inventory_automatically_calculated.htm&release=264.0.0&type=5)**  
    Net Zero Cloud aggregates emissions across a company’s assets and procurement activities for a year to provide the total annual emissions inventory. When you calculate an inventory, Net Zero Cloud uses the related carbon footprint records.