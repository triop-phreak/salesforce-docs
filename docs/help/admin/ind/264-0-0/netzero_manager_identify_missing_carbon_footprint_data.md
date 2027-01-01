---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 628064b103e5df8c659d842565210009e6d2976c992e11e6d623340a529ec82c
title: Carbon Footprint Data Gaps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_identify_missing_carbon_footprint_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_identify_missing_carbon_footprint_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0643bbc14aa8678fa8fe15f62d179f2b867cffcc3521ee4a01625ec34f0049bf
description: To avoid incomplete or missing data and correctly calculate your carbon footprint, make sure to identify incomplete information or gaps in energy use records.
products:
  - Net Zero
release: "264"
---
# Carbon Footprint Data Gaps

To avoid incomplete or missing data and correctly calculate your carbon footprint, make sure to identify incomplete information or gaps in energy use records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Data gaps, or incomplete information in carbon footprint records, can occur if:

- Energy use records share an organization asset and a reporting period with a carbon footprint record but aren’t linked to the carbon footprint record.
- Energy use records have overlapping start date or end date, missing start date or end date, or out-of-range start dates or end dates.
- Energy use data is missing for a fuel type within the carbon footprint reporting period.

Net Zero Cloud locates the sources of gaps in carbon footprint record data and helps you to resolve them.

To locate the sources of gaps in carbon footprint record data or gaps in energy use records, enable the Manage Data Gaps setting. See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Only the user who created the records or who has Modify All Records access to the records can view or modify the record. Users who are filling data gaps by creating the stationary asset energy use records can’t create them without the Modify All Records access. To enable a user to create the stationary asset energy use records, your Salesforce administrator must enable the Modify All Records access for the user on the required object. For more information about setting permissions, see [Troubleshoot Object and Record Access Issues](https://help.salesforce.com/articleView?id=admin_insufficient_privileges_map.htm&language=en_US).

- **[Fill Gaps in Your Energy Use Data](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_fill_gaps_carbon_footprint_data.htm&release=264.0.0&type=5)**  
    Fill any gaps in the energy use data for a stationary asset categorized as a commercial building either by using system estimates or by entering the data manually.
- **[How are Data Gaps From Unassociated Energy Use Records Filled?](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_data_gaps_unassociated_energy_use_records_filled.htm&release=264.0.0&type=5)**  
    Energy use records that share the stationary asset and reporting period can exist without being associated with a carbon footprint record, creating data gaps.
- **[How are Data Gaps From Reporting Date Related Issues Filled?](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_data_gaps_reporting_date_related_issues_filled.htm&release=264.0.0&type=5)**  
    Energy use records that are associated with a carbon footprint record can have issues with their reporting dates, creating data gaps.
- **[How are Data Gaps From Missing Energy Use Data Filled?](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_how_data_gaps_missing_energy_use_data_filled.htm&release=264.0.0&type=5)**  
    Energy use data for a fuel type can be missing from the carbon footprint data, creating data gaps. To resolve these data gaps, the data-gap-filling process provides fill data estimates for the energy use data. A daily average of energy consumption is calculated for the selected fuel type for the carbon footprint reporting year. The averages are calculated in kWh, a common unit across energy use records.