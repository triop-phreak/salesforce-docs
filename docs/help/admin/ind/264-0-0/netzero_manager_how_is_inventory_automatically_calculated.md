---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 616be8f7df9c937646f5a8210be35d38b9249aa826434d271dcae6fbb53f530e
title: Inventory Calculations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_how_is_inventory_automatically_calculated.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_is_inventory_automatically_calculated.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04769d077e3d29cbd2623e5d3b8fbc6443cdd30ad7baeb9e521ca22c6289fe09
description: Net Zero Cloud aggregates emissions across a company’s assets and procurement activities for a year to provide the total annual emissions inventory. When you calculate an inventory, Net Zero Cloud uses the related carbon footprint records.
products:
  - Net Zero
release: "264"
---
# Inventory Calculations

Net Zero Cloud aggregates emissions across a company’s assets and procurement activities for a year to provide the total annual emissions inventory. When you calculate an inventory, Net Zero Cloud uses the related carbon footprint records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To aggregate the carbon footprints in the annual emissions inventory, include these values in the carbon footprint records.

- Reporting Year—The year that the carbon footprint record belongs to. If you leave this field empty, Net Zero Cloud uses the start and end dates in the carbon footprint record to determine the reporting year.
- Footprint Stage—The status of the carbon footprint record’s audit stage.
- Annual Emissions Inventory—The annual emissions inventory record where this carbon footprint record is rolling up to. If you don’t specify an inventory record, Net Zero Cloud considers only the carbon footprint stage and reporting year to select the carbon footprint records to aggregate.

Net Zero Cloud then aggregates the carbon footprints by using these values.

- If the reporting year on a carbon footprint record matches the year that you selected when you created the inventory, Net Zero Cloud aggregates emissions from the carbon footprint record into the calculated inventory. If the carbon footprint record doesn’t include a reporting year, Net Zero Cloud determines the reporting year based on the start and end dates on the record. Then, if the calculated reporting year matches the year selected when you created the inventory, Net Zero Cloud considers the carbon footprint record for inventory calculation.
    
    The reporting year type can be calendar year (default) or fiscal year, depending on your settings. For more information about setting the default reporting year, see [Enable Net Zero Cloud Automation](https://help.salesforce.com/articleView?id=netzero_setup_enable_automation.htm&language=en_US).
- If the footprint stage on a carbon footprint record matches the carbon footprint stages that you selected when you created the inventory, Net Zero Cloud aggregates emissions from the carbon footprint record into the calculated inventory.
- If the Annual Emissions Inventory value of the carbon footprint record relates to an inventory record, Net Zero Cloud aggregates emissions from the carbon footprint record into the inventory. When Net Zero Cloud considers a carbon footprint record in the emissions inventory, the Annual Emissions Inventory value in the carbon footprint record is updated with the corresponding inventory record.