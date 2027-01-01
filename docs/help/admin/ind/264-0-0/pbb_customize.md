---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 765743be660a9dacc7cd3a18dd4f2056fd613ef221649bab5834efa33892c6f4
title: Configure Program Based Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_customize.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_customize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58ce58586152587b0861fc771f38bae665e130c017a3f7d5e49c4a207147f163
description: Ensure that your implementation of program based business meets the needs of your unique organization by configuring period groups, dimensions and forecast sets, and cloning the Data Processing Engine templates.
products:
  - Manufacturing
release: "264"
---
# Configure Program Based Business

Ensure that your implementation of program based business meets the needs of your unique organization by configuring period groups, dimensions and forecast sets, and cloning the Data Processing Engine templates.

1. **[Create a Period Group for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_create_period_groups_task.htm&release=264.0.0&type=5)**  
    Before you create forecast sets for Program Based Business, create period groups for your forecasts. Period groups contain details of periods for which forecasts are generated. You can generate forecasts for past or future periods by specifying the start period. Forecast periods can be of month, quarter, or year type. You can also define the number of forecast periods that must be displayed at any given time.
2. **[Create a Dimension for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_create_dimension_task.htm&release=264.0.0&type=5)**  
    Create forecast data for your components across multiple dimensions such as product location, production model, product variant, and product variant component.
3. **[Create a Forecast Set for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_create_forecast_sets_task.htm&release=264.0.0&type=5)**  
    Forecast Sets are the primary building blocks required to generate 360-degree forecasts. Forecast sets contain the necessary configuration information to generate manufacturing program forecasts. Create three separate forecast sets for your manufacturing program, manufacturing program variant, and manufacturing program component forecasts.
4. **[Create a Program Template](https://help.salesforce.com/s/articleView?id=ind.pbb_create_program_templates_task.htm&release=264.0.0&type=5)**  
    Create program templates to define a structure for your manufacturing programs. Then your account managers can quickly and easily set up customer-specific programs using those templates. Define the template sections with associated forecast sets that contain configuration details for the manufacturing program, the program variants, and related components. Also map the forecast fact object that stores the data for the program, variants, or components to the respective forecast sets. For example, you can create a template called Auto Program Template to generate forecasts for parts and accessories associated with a vehicle manufacturer program.