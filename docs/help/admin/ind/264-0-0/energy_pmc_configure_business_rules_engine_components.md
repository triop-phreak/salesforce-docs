---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da2387c8a77af91c3c75f3d68adcad8379e32b2b91ca6e7f155dead0db2d184b
title: Configure Business Rules Engine Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_pmc_configure_business_rules_engine_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_pmc_configure_business_rules_engine_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c26e2692f134be6c0ccbf32355994e6db1338ab6153d1ef6d407e6b2371ed38
description: The demo Business Rules Engine (BRE) components in Program Management Console are examples of formulas taken from the Utilities eTRM. Configure the components to calculate the rebates or other benefits of programs.
products:
  - Energy and Utilities
release: "264"
---
# Configure Business Rules Engine Components

The demo Business Rules Engine (BRE) components in Program Management Console are examples of formulas taken from the Utilities eTRM. Configure the components to calculate the rebates or other benefits of programs.

In Program Management Console, these Business Rules Engine components are used for demo:

Expression Sets:

- **Heatpump Energy Savings Benefit Formula** - Gives the total energy savings for a heatpump product.
- **Heatpump Rebate Benefit Formula** - Calculates the rebate benefit for heatpump products based on their capacity.
- **Insulation Energy Savings Benefit Formula** - Calculates the total energy saved by insulation based on the area.
- **Utilities Application Approval Rule** - Sets an action plan based on the program name from the **Utilities Application Approval DM** decision matrix. Automatically approves or rejects applications within a certain estimated incentive range.

Decision Matrices:

- **Utilities Application Approval DM** - Associates a program name with their estimated incentive and action plan template.

Each Benefit Type within a product has a BRE expression set that calculates the benefit.

For example, for the Heat Pump product, an expression set calculates the Energy Savings in kWh, and another expression set calculates the Rebate in Dollars.

1. In the App Launcher, search for Business, and click **Business Rules Engine**.
2. In the list, click the expression set that you want to customize.
    
    For example, click **Utilities Application Approval Rule**.
3. On the Details tab, in the Expression Set Versions area, select a version.
    
    For example, click **Utilities Application Approval Rule V1**.
    
    The version opens in the expression set builder.
4. Make your changes in the expression set builder.
    
    For example, you can automatically approve applications that have an estimated incentive value that's less than 200 instead of 100.
5. Save your changes.

See Also:

- [Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&type=5&language=en_US)
- [Decision Matrices](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&type=5&language=en_US)
- [Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.business_rules_engine.htm&type=5&language=en_US)