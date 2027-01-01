---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81db54c60afd5b0d93f0bff86ae4361f448138828b90ace2ede971fdb64c4181
title: Set Up and Configure Program Based Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_admin_workflow_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_admin_workflow_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8819af643f0bf3d8c50b2cc2109d479983a265ae601cdfc106af07f95835d33b
description: These high-level steps define the admin workflow for Program Based Business.
products:
  - Manufacturing
release: "264"
---
# Set Up and Configure Program Based Business

These high-level steps define the admin workflow for Program Based Business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Watch this video to understand how to set up Program Based Business.

If you can’t watch the video in full screen, open the video on a new tab: [Set Up Program-Based Business in Manufacturing Cloud](https://salesforce.vidyard.com/watch/WVSfEwg4eEp98xVMWgMHho).

Review the admin workflow for program based business.

![Program Based Business Admin Workflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_admin_workflow.png)

1. Enable Program Based Business and supporting features. See [Enable Features for Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&type=5&language=en_US).
2. Assign permission sets. See [Assign User Permissions](https://help.salesforce.com/s/articleView?id=ind.pbb_assign_permissions.htm&release=264.0.0&type=5 "Assign permission sets to user profiles based on their required level of access.").
3. Create dimensions and period groups. See [Create a Dimension for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_create_dimension_task.htm&release=264.0.0&type=5 "Create forecast data for your components across multiple dimensions such as product location, production model, product variant, and product variant component.") and [Create a Period Group for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_create_period_groups_task.htm&release=264.0.0&type=5 "Before you create forecast sets for Program Based Business, create period groups for your forecasts. Period groups contain details of periods for which forecasts are generated. You can generate forecasts for past or future periods by specifying the start period. Forecast periods can be of month, quarter, or year type. You can also define the number of forecast periods that must be displayed at any given time.").
4. Create and configure forecast sets. See [Create a Forecast Set for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_create_forecast_sets_task.htm&release=264.0.0&type=5 "Forecast Sets are the primary building blocks required to generate 360-degree forecasts. Forecast sets contain the necessary configuration information to generate manufacturing program forecasts. Create three separate forecast sets for your manufacturing program, manufacturing program variant, and manufacturing program component forecasts.").
5. Create program templates. See [Create a Program Template](https://help.salesforce.com/s/articleView?id=ind.pbb_create_program_templates_task.htm&release=264.0.0&type=5 "Create program templates to define a structure for your manufacturing programs. Then your account managers can quickly and easily set up customer-specific programs using those templates. Define the template sections with associated forecast sets that contain configuration details for the manufacturing program, the program variants, and related components. Also map the forecast fact object that stores the data for the program, variants, or components to the respective forecast sets. For example, you can create a template called Auto Program Template to generate forecasts for parts and accessories associated with a vehicle manufacturer program.").
6. Define customer products and manufacturing supplier products. See [Add Customer and Supplier Products](https://help.salesforce.com/s/articleView?id=ind.pbb_create_products_task.htm&release=264.0.0&type=5 "Add your products and your customer’s products. Program Managers can then create relationships between them using the Product Related Material object.").
7. Run Data Processing Engine definitions. See [Calculate Component Forecasts with Data Processing Engine Templates for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_data_processing_engines_task.htm&release=264.0.0&type=5 "Program Based Business uses Data Processing Engines to generate component forecasts. You can customize jobs, generate or recalculate data, or schedule the Data Processing Engine job to run during rollover at the end of a period.") and [Generate Component Forecasts Using Flows](https://help.salesforce.com/s/articleView?id=ind.pbb_additional_resources_for_flows_reference.htm&release=264.0.0&type=5 "You can orchestrate a flow using Flow Builder to run the Data Processing Engine jobs to calculate component forecasts.").
8. Transform forecast data to opportunities, and quotes to sales agreements. See [Transform Forecast Data](https://help.salesforce.com/s/articleView?id=ind.pbb_transform_fact_to_opportunity_concept.htm&release=264.0.0&type=5 "After you generate the manufacturing program component forecasts, your account managers can use the forecast data to create opportunities. Use the Transformations API with Program Based Business to convert the manufacturing program component forecast fact records to opportunities. You can also use the Transformations API to convert quotes to sales agreements.") and [Transformations](https://developer.salesforce.com/docs/atlas.en-us.mfg_api_devguide.meta/mfg_api_devguide/connect_resources_transformations.htm).