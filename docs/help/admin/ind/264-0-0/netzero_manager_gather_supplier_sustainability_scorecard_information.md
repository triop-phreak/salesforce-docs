---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d8134badd770f109a213d5508f427f6c4977401441bf6a631a561b69e45b234
title: Gather Supplier’s Sustainability Scorecard Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_gather_supplier_sustainability_scorecard_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_gather_supplier_sustainability_scorecard_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b290a2f20e8a3946f2a307916f371fe773bed8300527cccf51f02b6f9fa064e0
description: You can communicate with suppliers about the scorecard record that you created for them using platform tools like the email form on the record and Marketing Cloud Account Engagement. You can request that suppliers provide their sustainability scorecard information.
products:
  - Net Zero
release: "264"
---
# Gather Supplier’s Sustainability Scorecard Information

You can communicate with suppliers about the scorecard record that you created for them using platform tools like the email form on the record and Marketing Cloud Account Engagement. You can request that suppliers provide their sustainability scorecard information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Your partner community users, such as suppliers can use Experience Cloud and the Experience Cloud site that you create to upload their sustainability scorecard information. For more information, see [Experience Cloud](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)

Note Your partner community users can’t create a sustainability scorecard record.

When uploading data, a supplier should ensure that these values are provided:

- The status of the science-based target.
- The type of supplier emissions reduction commitment, in line with the criteria and recommendations of the Science Based Targets initiative (SBTi), such as:
    
    - 1.5° Celsius to set targets across all the greenhouse gas scopes.
    - Net zero to set a long-term science-based target to reach net zero value chain greenhouse gas emissions by no later than 2050.
- The type of supplier-provided emissions provided by the supplier:
    
    - Supplier-Allocated Emissions: When the supplier’s scope 1, 2, or 3 emissions value is the final allocated value after allocating their emissions value.
    - Total Supplier Emissions: When the supplier’s total greenhouse gas emissions value is the total emissions value.
- The emissions values for the scope they want to report:
    
    - Scope 1 Emissions (tCO2e)
    - Scope 2 Location-Based Emissions (tCO2e)
    - Scope 2 Market Based Emissions (tCO2e)
    - Scope 3 Emissions (tCO2e)
- The supplier’s water-related activity details:
    - Organization Water Allocation Percentage
    - Water Consumption Value
    - Withdrawal Unit
    - Water Discharge Value
    - Consumption Unit
    - Water Withdrawal Value
    - Discharge Unit
    - Supplier Water Activity Type

You must validate the emissions data provided by the supplier by distributing them across different procurement items based on the EEIO-based emissions calculations. Based on the selected emissions scope, select the appropriate calculation measure used to allocate the emissions data:

- Supplier-Provided Emissions Values: The supplier provides the scope 3 emissions data that your organization is directly responsible for.
- Supplier Annual Revenue: The scope 3 emissions from the supplier is allocated by a ratio of the amount spent by your organization to the supplier’s total revenue. The supplier provides their revenue data along with the total emissions. You can use your organization’s spend amount against the supplier revenue to find the percentage of your scope 3 emissions.
- Emissions Percentage: The scope 3 emissions from the supplier is allocated based on the percentage of emissions allocated by the supplier to the company. The supplier provides their overall company emissions and lets you know the exact percentage that your organization is responsible for.
- Company Annual Expenditure: The sum of the calculated EEIO Scope 3 emissions from the related procurement items.