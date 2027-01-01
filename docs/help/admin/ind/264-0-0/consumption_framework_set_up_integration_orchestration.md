---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c16fce19e6762c2027d8718f57850bdbb6eee1f3507be80e380959b80022e1dd
title: Set Up Integration Orchestration in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/consumption_framework_set_up_integration_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.consumption_framework_set_up_integration_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b870901ed64c67b5b79be87c646c98026bd2933e1b56cb0d032f84476fe619c4
description: Integration Orchestration employs advanced decision-making processes using context service with Business Rules Engine to generate the integration plan.
products:
  - Financial Services
release: "264"
---
# Set Up Integration Orchestration in Financial Services Cloud

Integration Orchestration employs advanced decision-making processes using context service with Business Rules Engine to generate the integration plan.

Generate an integration plan and run the plan by using invocable actions in the flow. Review the status of the integration callouts and track integrations by using the Integration Execution Status Lightning Web Component.

![Integration Execution Status Lightning Web Component in a record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/data_consumption_framework/integration_execution_status.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Integration Execution Status Lightning Web Component isn't available for communities.

- **[Prepare Integration Procedures and Omnistudio Data Mapper](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_prepare_integration_procedures_and_dataraptors.htm&release=264.0.0&type=5)**  
    As a prerequisite to setting up integration definitions, create the Data Mapper and the relevant integration procedures to define the integrations.
- **[Create Integration Definitions for Integration Orchestration](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_create_integration_definitions.htm&release=264.0.0&type=5)**  
    An integration definition is a framework to set up integrations with different external endpoints quickly and efficiently.
- **[Create and Map Context Definitions](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_create_and_map_context_definitions.htm&release=264.0.0&type=5)**  
    Define the context structure in which you want to determine the parameters for Integration Orchestration. The data from the context service is mapped as inputs to the Business Rules Engine (BRE).
- **[Decision Table and Expression Set Configuration](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_create_decision_table_and_expression_set.htm&release=264.0.0&type=5)**  
    Define the required fields and attributes to create decision tables and expression sets.
- **[Build a Flow with Invocable Actions](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_flow_with_invocable_actions.htm&release=264.0.0&type=5)**  
    You can invoke build context, create and execute integration plan to orchestrate integrations.
- **[View the Integration Execution Status with Integration Orchestration](https://help.salesforce.com/s/articleView?id=ind.consumption_framework_add_integration_execution_status.htm&release=264.0.0&type=5)**  
    Give your users a comprehensive view of all the integration callouts. Users can easily manage manual and automatically-triggered integrations–all in one place.