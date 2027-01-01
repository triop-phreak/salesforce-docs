---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8052988e155d1569c8067b1b6bed3e19fec64ea47172c0093b34de6f63d9c42
title: "Example: Automatically Create Stationary Asset Energy User Records Based on Selected Criteria"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_example_automatically_create_energy_user_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_example_automatically_create_energy_user_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05f53f1b439ec89009a01509bb5bfd89728f8e99d86befc3525fc2ffcadd1083
description: This example shows how to set up estimated energy use criteria to create estimated energy use records automatically, so your energy use data remains complete and ready for compliance. The energy use records are created in two stages. First, filter the stationary assets based on the country, region, minimum floor area, and maximum floor area. Then, create the energy use records for the filtered stationary assets based on the generation criteria, such as the fuel type, start date, end date, and whether to use a manual fuel consumption value or the average fuel consumption from the current year.
products:
  - Net Zero
release: "264"
---
# Example: Automatically Create Stationary Asset Energy User Records Based on Selected Criteria

This example shows how to set up estimated energy use criteria to create estimated energy use records automatically, so your energy use data remains complete and ready for compliance. The energy use records are created in two stages. First, filter the stationary assets based on the country, region, minimum floor area, and maximum floor area. Then, create the energy use records for the filtered stationary assets based on the generation criteria, such as the fuel type, start date, end date, and whether to use a manual fuel consumption value or the average fuel consumption from the current year.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Before you begin, turn on Manage Data Gaps. See [Enable Net Zero Cloud Features](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_add_netzero_settings.htm&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_example.png)

Example

1. Define estimated energy use criteria.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Field</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Value</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Electricity energy use criteria</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Fuel Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Electricity</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Fill Method</td><td class="slds-cell-wrap" style="vertical-align:top;">Manual</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Object Developer Name</td><td class="slds-cell-wrap" style="vertical-align:top;">Stationary Asset Environmental Source</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Country</td><td class="slds-cell-wrap" style="vertical-align:top;">United States</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Region</td><td class="slds-cell-wrap" style="vertical-align:top;">AMER</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Floor Area Min</td><td class="slds-cell-wrap" style="vertical-align:top;">1</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Floor Area Max</td><td class="slds-cell-wrap" style="vertical-align:top;">21</td></tr></tbody></table>
2. From the actions menu, select **Generate Energy Use Record**.
3. Enter the generation criteria.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Field</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Value</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Start Date</td><td class="slds-cell-wrap" style="vertical-align:top;">Jan 1, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">End Date</td><td class="slds-cell-wrap" style="vertical-align:top;">Mar 31, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Energy Consumption</td><td class="slds-cell-wrap" style="vertical-align:top;">1000</td></tr></tbody></table>
4. Click **Generate**.
5. Go to the Related tab to view the estimated energy use job run record.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <tbody>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Name</strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;"><strong>From Date</strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;"><strong>To Date</strong></td>

                    <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Job</strong></td>

                  </tr>
                  <tr class="">
                    <td class="slds-cell-wrap" style="vertical-align:top;">
                      <p style="margin-bottom:0;">Electricity energy use criteria_Diesel_2026-01-01_2026-03-29</p>
                    </td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">1/1/2026</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">3/29/2026</td>

                    <td class="slds-cell-wrap" style="vertical-align:top;">0mdSG000002BCj3YAG</td>

                  </tr>
                </tbody>
              </table>
6. Open the estimated energy use job run record.
7. To view the created estimated energy use records, go to the Related tab.
    
    These stationary asset energy use records are generated.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Name</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Fuel Type</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Start Date</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>End Date</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">SAES-Electricity energy use criteria_Diesel_2026-01-01_2026-01-31</td><td class="slds-cell-wrap" style="vertical-align:top;">Electricity</td><td class="slds-cell-wrap" style="vertical-align:top;">1/1/2026</td><td class="slds-cell-wrap" style="vertical-align:top;">1/31/2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">SAES-Electricity energy use criteria_Diesel_2026-02-01_2026-02-28</td><td class="slds-cell-wrap" style="vertical-align:top;">Electricity</td><td class="slds-cell-wrap" style="vertical-align:top;">2/1/2026</td><td class="slds-cell-wrap" style="vertical-align:top;">2/28/2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">SAES-Electricity energy use criteria_Diesel_2026-03-01_2026-03-29</td><td class="slds-cell-wrap" style="vertical-align:top;">Electricity</td><td class="slds-cell-wrap" style="vertical-align:top;">3/1/2026</td><td class="slds-cell-wrap" style="vertical-align:top;">3/31/2026</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note To identify an estimated energy use record from a record that you created manually, verify whether there’s an estimated energy use job run value.

When you have the actual consumption data available for the date range and fuel type, create the energy use records and delete the estimated energy use records.