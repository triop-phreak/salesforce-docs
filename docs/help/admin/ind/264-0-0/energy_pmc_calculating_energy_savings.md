---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98dac87a13205bd1417f70a1896924170622dbb8214092c25ac3d8a24be0e781
title: Calculate Energy Savings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_pmc_calculating_energy_savings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_pmc_calculating_energy_savings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b4c07c6615d72787d5491ebf13ce3d5ef011d4293b169f7114ac10c2b4036dc
description: Calculate the product benefits selected by a customer by configuring the Usage Impact Factor and Benefit objects.
products:
  - Energy and Utilities
release: "264"
---
# Calculate Energy Savings

Calculate the product benefits selected by a customer by configuring the Usage Impact Factor and Benefit objects.

Salesforce uses Business Rules Engine (BRE) expression sets and aggregation automation from Data Processing Engine (DPE) to calculate the benefits.

Let's look at an example. An Energy Efficiency Program has a measure called Heatpump Rebate. We need to do some set up first. Set up Usage Impact objects such that the Usage Impact Factor is assigned to a measure within a program. For example, the Usage Impact Group Program Measure object EEProgram Impact Measures 2023 captures the impact of the product object Heatpump on the Program object Energy Efficiency Program.

Then, here's how Salesforce calculates the energy savings for each customer who applied for the rebate.

- The attributes of the Heatpump product are selected in the Utility Self Service Portal during runtime.
- The Process Approved Application flow invokes a computation flow, which calls an invocable action.
- The invocable action identifies the benefits of the product and program, and picks up the runtime attributes for the product. Then it uses BRE expression sets to calculate the benefits of the application.
- Each Benefit Type within a product has a BRE expression set that calculates the benefit. For example, for the Heat Pump product, an expression set calculates the Energy Savings in kWh, while another expression set calculates the Rebate in US$. The output of the BRE expression sets is stored in the Benefit object.
- The benefits are then aggregated by DPE based on Benefit Type, and presented in the charts in the Program Management Console.

See Also

- [Data Model for Clean Energy Program](https://help.salesforce.com/s/articleView?id=ind.energy_understand_the_datamodel_for_clean_energy_programs.htm&language=en_US)
- [Energy and Utilities Cloud Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.eu_developer_guide.meta/eu_developer_guide/eu_objects_overview.htm)