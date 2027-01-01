---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09b8f961521099fc0ed42b45e6428157ff044b0a792020ff9b1947e0da35ec0d
title: Manage the Data Source for an Experience Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_manage_the_data_source_for_an_experience_component_649647.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_manage_the_data_source_for_an_experience_component_649647.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83d11e55b7ca4964177ce351e19858e87eb378b0c1edcb4fd7f0d80d14d0bb99
description: Some Experience components use data sources to pull in information to display.
products:
  - Insurance
release: "264"
---
# Manage the Data Source for an Experience Component

Some Experience components use data sources to pull in information to display.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note If your experience component doesn't have or doesn't need a data source, you can skip this topic.

The highlighted are in this flow shows where you are in the process of customizing Experience components:![Illustrates the component customization flow with the second and third steps highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/manage_data_source.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Most data sources used by experience components are one of these:

- Integration Procedure
- Omnistudio Data Mapper
- Apex Remote used for a Vlocity Insurance service

Before You Begin

- Determine what data source you plan to use.
- If you're using a Vlocity Insurance service or one of the out-of-the-box Data Mappers or Integration Procedures, determine what remote options and other settings you want to use, and what values to assign to each.
- If you're using a totally custom Data Mapper, Integration Procedure, or other data source, make sure it's created and tested. Determine what options and settings you need, and what values to assign to each.

1. [Replace the Data Source on the FlexCardReplace the Data Source on the FlexCard](https://help.salesforce.com/s/articleView?id=ind.insurance_replace_the_data_source_on_the_flexcard_649682.htm&release=264.0.0&type=5 "If you need to, you can replace the data source on a FlexCard with another data source:")
2. [Modify Options and Inputs on the Data SourceModify Options and Inputs on the Data Source](https://help.salesforce.com/s/articleView?id=ind.insurance_modify_options_and_inputs_on_the_data_source_649716.htm&release=264.0.0&type=5 "If the current data source is the correct one, but you need to make changes to specific things like inputs or options, you can do that. Here's how:")
3. [Make Changes to the Data Source DirectlyMake Changes to the Data Source Directly](https://help.salesforce.com/s/articleView?id=ind.insurance_make_changes_to_the_data_source_directly_649739.htm&release=264.0.0&type=5 "If the data source for a component is an Omnistudio Data Mapper or an Integration Procedure, you can make changes to the Data Mapper or Integration Procedure directly to get the data you want flowing into your site.")

[Customize a Component](https://help.salesforce.com/s/articleView?id=ind.insurance_t_customize_a_component_649791.htm&release=264.0.0&type=5 "To customize an Experience component, you can make changes to the FlexCard for that component. Changes can include adding elements, making changes to the existing element, and removing elements.")

- **[Replace the Data Source on the FlexCard](https://help.salesforce.com/s/articleView?id=ind.insurance_replace_the_data_source_on_the_flexcard_649682.htm&release=264.0.0&type=5)**  
    If you need to, you can replace the data source on a FlexCard with another data source:
- **[Modify Options and Inputs on the Data Source](https://help.salesforce.com/s/articleView?id=ind.insurance_modify_options_and_inputs_on_the_data_source_649716.htm&release=264.0.0&type=5)**  
    If the current data source is the correct one, but you need to make changes to specific things like inputs or options, you can do that. Here's how:
- **[Make Changes to the Data Source Directly](https://help.salesforce.com/s/articleView?id=ind.insurance_make_changes_to_the_data_source_directly_649739.htm&release=264.0.0&type=5)**  
    If the data source for a component is an Omnistudio Data Mapper or an Integration Procedure, you can make changes to the Data Mapper or Integration Procedure directly to get the data you want flowing into your site.