---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75a26c7737e9193b2bd09e8a907ef790bbb0c2012b8cc7dc92b7272f16fcf939
title: Prepare Your Org for Agentforce for Sales Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_gen_ai_agentforce_sales_planning_prepare_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_gen_ai_agentforce_sales_planning_prepare_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4464b799b338978c5db4ffc3910bcf5184f4bc191397e0dbcea5ce41cb77f221
description: Before you get started with Agentforce for Sales Planning, configure your org with the required licenses, prepare your data records and set up required features to use this agent.
products:
  - Manufacturing
release: "264"
---
# Prepare Your Org for Agentforce for Sales Planning

Before you get started with Agentforce for Sales Planning, configure your org with the required licenses, prepare your data records and set up required features to use this agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

Make sure your org is provisioned with these licenses.

- EinsteinForManufacturingAddOn
- UniversalCreditMetering
- AgentforceEmployeeAgentAddOn
- ManufacturingCloudAddOn

Make sure these features are enabled.

- Context Service Base
- Industries Visit
- Manufacturing Program Based Business
- Manufacturing Sales Agreement
- Sales Agreement Foundations

For details about the customer data and Salesforce objects used in the template's actions, see [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&language=en_US&type=5).

1. To use the Program Forecasts to Opportunities topic, complete these prerequisites:
    1. [Enable program based business](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&type=5&language=en_US).
    2. [Configure an active program template](https://help.salesforce.com/s/articleView?id=ind.pbb_create_program_templates_task.htm&type=5&language=en_US).
    3. Create Forecast Fact Records: Ensure Manufacturing Program Component Forecast Fact records are created and available with key fields like quantity, margin, and associated product details filled. See [Forecast Fact Objects with Program Based Business](https://help.salesforce.com/s/articleView?id=ind.pbb_forecast_fact_objects.htm&type=5&language=en_US)
    4. Associate Products with a Price Book: Associate your products with the product component price book using the Product Related Material (PRM) object. While converting forecast facts to opportunities, agents retrieve the applicable price book from the PRM configuration. Also, if multiple price books are associated with the products or no price book is specified, the standard price book will be used by default.
    5. [Enable Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_activate_context_definition.htm&type=5&language=en_US)
    6. Define Source Context Mapping: Define source context mapping and target context mapping within the Manufacturing Program Template to specify how forecast data is sourced and mapped to Salesforce objects. Specify the context definition name (e.g., ProgramForecastFactOpportunityConversion\_\_stdctx) and ensure source and target context mappings are added to the same template used in the manufacturing program. Missing or incorrect mappings will prevent the transformation process from running correctly. See [Create a Template Section](https://help.salesforce.com/s/articleView?id=ind.pbb_create_template_section_task.htm&type=5&language=en_US). By default, you receive one context definition, which you can extend and customize as needed. See [Extend a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_extend_context_definitions.htm&type=5&language=en_US)
    7. Enable Product Schedules: Enable quantity and revenue scheduling on products by configuring the Product Schedules Settings. If you're using Lightning Experience, you must also enable customization of product schedules. See [Product Schedules](https://help.salesforce.com/s/articleView?id=sales.enabling_schedules.htm&language=en_US&type=5).
2. To use the Sales Agreement Management subagent, enable [Sales Agreements Foundations](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&type=5&language=en_US).
3. To use the Sales Agreement Bulk Update subagent, enable [Sales Agreements Foundations](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&type=5&language=en_US) and assign the Sales Agreements Bulk Update user permission set to your User record.