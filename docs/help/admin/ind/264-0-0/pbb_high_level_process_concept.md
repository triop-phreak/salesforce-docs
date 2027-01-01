---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5cd191341f7807a8f5692b50524c7d3f421cbb95d8362f948ef949095af6253
title: Program Based Business Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pbb_high_level_process_concept.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pbb_high_level_process_concept.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34976c90523572169aaa2062fc5c9be84faa92f8b4a03749f9ee302bcedaabb6
description: Understand the high-level steps for setting up and using Program Based Business.
products:
  - Manufacturing
release: "264"
---
# Program Based Business Workflow

Understand the high-level steps for setting up and using Program Based Business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Program based business workflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/238_pbb_overall_workflow.png)

1. Enable Program Based Business, Advanced Account Forecasting, and Data Pipelines in Setup. See [Enable Features for Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&type=5&language=en_US).
2. Assign permission sets and object access to user profiles. See [Assign Permission Sets for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_assign_permissions.htm&release=264.0.0&type=5 "Assign permission sets to user profiles based on their required level of access.").
3. Create Forecast Sets
    
    Define forecast sets with configuration details for the manufacturing program, the program variants, and related components. See [Create a Forecast Set for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_create_forecast_sets_task.htm&release=264.0.0&type=5 "Forecast Sets are the primary building blocks required to generate 360-degree forecasts. Forecast sets contain the necessary configuration information to generate manufacturing program forecasts. Create three separate forecast sets for your manufacturing program, manufacturing program variant, and manufacturing program component forecasts."), [Create a Period Group for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_create_period_groups_task.htm&release=264.0.0&type=5 "Before you create forecast sets for Program Based Business, create period groups for your forecasts. Period groups contain details of periods for which forecasts are generated. You can generate forecasts for past or future periods by specifying the start period. Forecast periods can be of month, quarter, or year type. You can also define the number of forecast periods that must be displayed at any given time."), and [Create a Dimension for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_create_dimension_task.htm&release=264.0.0&type=5 "Create forecast data for your components across multiple dimensions such as product location, production model, product variant, and product variant component.").
4. Create Program Templates
    
    Create program templates to define a structure for your manufacturing programs. Then your program managers can quickly and easily set up customer-specific programs using those templates. You define the template sections with associated forecast sets that contain configuration details for the manufacturing program, the program variants, and related components. Also map the forecast fact object that stores the data for the program, variants, or components to the respective forecast sets. For example, you can create a template called Auto Program Template to generate forecasts for parts and accessories associated with a vehicle manufacturer program. See [Create a Program Template](https://help.salesforce.com/s/articleView?id=ind.pbb_create_program_templates_task.htm&release=264.0.0&type=5 "Create program templates to define a structure for your manufacturing programs. Then your account managers can quickly and easily set up customer-specific programs using those templates. Define the template sections with associated forecast sets that contain configuration details for the manufacturing program, the program variants, and related components. Also map the forecast fact object that stores the data for the program, variants, or components to the respective forecast sets. For example, you can create a template called Auto Program Template to generate forecasts for parts and accessories associated with a vehicle manufacturer program.").
5. Define Manufacturing Programs
    
    Your program managers create customer-specific programs using program templates. See [Create a Manufacturing Program](https://help.salesforce.com/s/articleView?id=ind.pbb_create_manufacturing_program_task.htm&release=264.0.0&type=5 "Account managers can easily create customer-specific programs using program templates.").
6. Create Advanced Account Forecast Set Uses
    
    Advanced Account Forecast Set Use object defines the relationship between an advanced account forecast set and another object (for example, a manufacturing program) whose record serves as the context for generating forecasts. Create two Advanced Account Forecast Uses — one for the manufacturing program and another one for the manufacturing program variant. See [Create an Advanced Forecast Set Use](https://help.salesforce.com/s/articleView?id=ind.pbb_create_forecast_set_use_task.htm&release=264.0.0&type=5 "Use the Advanced Account Forecast Set Use object to associate the program forecast set with an object record whose data is used when generating forecasts. For example, select a manufacturing program as the Forecast Context to base forecasts on those records. Create two forecast set uses, one for the manufacturing program and one for the program variant. The forecast set use for manufacturing program components is created when your admin runs the Data Processing Engine definitions.").
7. Import Data Using CSV Files
    
    Program managers import data from separate CSV files for the manufacturing program and the manufacturing program variant. See [Create a .CSV File](https://help.salesforce.com/s/articleView?id=ind.pbb_csv_template_guidelines.htm&release=264.0.0&type=5 "Follow these guidelines when you prepare a .csv file for import.") and [Import Data from a .CSV File](https://help.salesforce.com/s/articleView?id=ind.pbb_csv_import_task.htm&release=264.0.0&type=5 "Import data from a .csv file into a target object. Use this data to calculate supplier component forecasts, but only after you run data processing engine templates.").
8. Define Customer Products and Manufacturing Supplier Products
    
    Define your customers’ products and the manufacturing supplier products. Use the Product Purpose field to differentiate between your products and theirs. For example, select product purpose as Plan for customer products and product variants, and Sell for product components. See [Add Customer and Supplier Products](https://help.salesforce.com/s/articleView?id=ind.pbb_create_products_task.htm&release=264.0.0&type=5 "Add your products and your customer’s products. Program Managers can then create relationships between them using the Product Related Material object.").
9. Create Relationships between Customer and Supplier Products
    
    Associate your products with your customer’s products by using the Product Related Material object. See [Create Relationships Between Customer Products and Manufacturing Supplier Products](https://help.salesforce.com/s/articleView?id=ind.pbb_create_relationships_task.htm&release=264.0.0&type=5 "Associate your products with your customer’s products by creating relationships.").
10. Generate Component Forecasts with Data Processing Engines
    
    Run Data Processing Engine templates for the component forecast calculations. See [Calculate Component Forecasts with Data Processing Engine Templates for Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_data_processing_engines_task.htm&release=264.0.0&type=5 "Program Based Business uses Data Processing Engines to generate component forecasts. You can customize jobs, generate or recalculate data, or schedule the Data Processing Engine job to run during rollover at the end of a period.") and [Generate Component Forecasts Using Flows](https://help.salesforce.com/s/articleView?id=ind.pbb_additional_resources_for_flows_reference.htm&release=264.0.0&type=5 "You can orchestrate a flow using Flow Builder to run the Data Processing Engine jobs to calculate component forecasts.").
11. Transform Manufacturing Program Forecast Facts to Opportunities or Quotes to Sales Agreements
    
    Use the business transformation APIs with Program Based Business to convert the forecast fact records into opportunities or quotes into opportunities. Define mappings between the fact and opportunity objects or the quote and sales agreement objects using the ObjectHierarchyRelationship metadata API. See [Transform Forecast Data](https://help.salesforce.com/s/articleView?id=ind.pbb_transform_fact_to_opportunity_concept.htm&release=264.0.0&type=5 "After you generate the manufacturing program component forecasts, your account managers can use the forecast data to create opportunities. Use the Transformations API with Program Based Business to convert the manufacturing program component forecast fact records to opportunities. You can also use the Transformations API to convert quotes to sales agreements.") and [Transformations](https://developer.salesforce.com/docs/atlas.en-us.mfg_api_devguide.meta/mfg_api_devguide/connect_resources_transformations.htm).