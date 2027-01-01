---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1aa7fdcebf1e33cc73c97845f7bcff8ab5a20ac3240eb17a1c303eca47f5d2a0
title: Key Performance Indicators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_analytics_carbon_credit_allocation_dashboard_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_analytics_carbon_credit_allocation_dashboard_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 167c0a20923649b5cb9441dc9f0b803f792244fd026b3777f1a2841aa0e1dc88
description: Learn the definitions and calculations of key metrics shown in the Carbon Credit Allocation dashboard.
products:
  - Net Zero
release: "264"
---
# Key Performance Indicators

Learn the definitions and calculations of key metrics shown in the Carbon Credit Allocation dashboard.

  
| METRIC | DESCRIPTION | CALCULATION |
| --- | --- | --- |
| Total Emissions | Total greenhouse gas emissions. | Total emissions in tCO2e |
| Total Credits Allocated | Overall number of carbon credits allocated. Carbon credits are tradable units representing the reduction or removal of one metric ton of carbon dioxide or its equivalent greenhouse gasses. | Total Carbon Credits Allocated in tCO2e |
| Net Emissions | Overall greenhouse gas emissions after considering emissions produced and reductions achieved. | Net Emissions in tCO2e |
| Credits Purchased | Count of carbon credits acquired, reflecting the amount of emissions reduction achieved through the purchase of carbon offsets or credits. | Total Credits Purchased |
| Credits Allocated | Count of carbon credits assigned or allocated. | Total Carbon Credits Allocated in tCO2e |
| Credits Carried Forward | Count of carbon credits from previous periods that are carried forward and can be used in subsequent periods to offset greenhouse gas emissions. | Total carbon credits from previous periods that are carried forward |
| Cost | The total expense related to the allocation of carbon credits. | Sum of CarbonCreditDistribution.TotalCrbnCrAllocCost\_Aggregated |
| Total Projects | Number of Carbon Credit Projects | Total count of Carbon Credit Projects based on the unique project Id. |
| Avg price per tCO2e | The average cost per metric ton of carbon dioxide equivalent (tCO2e) based on the total cost divided by the total number of purchased carbon credits. | Sum(TotalCost) / sum(CreditsPurchased) |
| Sustainability Credits | Count of Sustainability Credits associated with a carbon credit project. | Count of Sustainability Credits associated with a Carbon Credit Project. |
| Total Credits Purchased | Count of carbon credits acquired or purchased. | Sum of the carbon credits purchased. |
| Total Credits Allocated | Count of carbon credits assigned or allocated to specific projects. | Sum of the carbon credits allocated. |
| Available Credits | Count of carbon credits that are currently accessible or available for use. | Sum of the carbon credits available. |
| Total Spend | Total expenses associated with the project that supports the sustainability initiatives. | Sum of expenses associated with the project that supports the sustainability initiatives. |