---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b73dcdac2e5b6fde41202f7edd0c09b8626017315d068c3685b25f6f3fe1229
title: Automated Data Filling for Energy Use Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_automated_data_filling_energy_use_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_automated_data_filling_energy_use_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bc4aa0699af71376c973cdedba5907c85205c91df93c04de68d60dc42aff3d4
description: Reduce manual effort by using automated data-filling rules to create energy use records for stationary assets. Generate estimated data in advance to make sure that your data remains complete.
products:
  - Net Zero
release: "264"
---
# Automated Data Filling for Energy Use Records

Reduce manual effort by using automated data-filling rules to create energy use records for stationary assets. Generate estimated data in advance to make sure that your data remains complete.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Automated data filling adds proactive estimation capabilities to your existing gap-filling activities. To automatically generate estimated energy use data in advance, set specific asset criteria and select predefined fill logic methods.

By generating records automatically, you make sure that your energy use data remains complete and ready for compliance. When real data becomes available, it takes precedence over the estimates so that your final reports are based on the most reliable facts.

- **[Set Up Automated Data Fill Criteria](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_set_up_automated_data_filling_criteria.htm&release=264.0.0&type=5)**  
    Add proactive estimation capabilities to your existing gap-filling activities by using automated data filling. To automatically generate estimated energy use data, set specific asset criteria and select a predefined fill logic method in the estimated energy use criteria.
- **[Automatically Generate Estimated Energy Use Records](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_automatically_generate_estimated_energy_use_records.htm&release=264.0.0&type=5)**  
    Make sure that your energy use data remains complete and ready for compliance by automatically filling missing information with estimated records.
- **[Example: Automatically Create Stationary Asset Energy User Records Based on Selected Criteria](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_example_automatically_create_energy_user_records.htm&release=264.0.0&type=5)**  
    This example shows how to set up estimated energy use criteria to create estimated energy use records automatically, so your energy use data remains complete and ready for compliance. The energy use records are created in two stages. First, filter the stationary assets based on the country, region, minimum floor area, and maximum floor area. Then, create the energy use records for the filtered stationary assets based on the generation criteria, such as the fuel type, start date, end date, and whether to use a manual fuel consumption value or the average fuel consumption from the current year.