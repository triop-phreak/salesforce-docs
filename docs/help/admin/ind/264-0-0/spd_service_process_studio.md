---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a668232719737b8d13a501899de6641765a7226aabbe92dd727785787932e9d
title: Service Process Studio Basics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/spd_service_process_studio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.spd_service_process_studio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1a07cda6fb51726ca74ca74f72d27dd74d478c984d57e0f9a6baac0a27fb309
description: Use Service Process Studio to create a service process definition from end to end. The Service Process Studio is a setup framework that helps you to create service process definitions seamlessly. The studio takes you through a set of steps starting from providing the basic details to associating a fulfillment flow.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Service Process Studio Basics

Use Service Process Studio to create a service process definition from end to end. The Service Process Studio is a setup framework that helps you to create service process definitions seamlessly. The studio takes you through a set of steps starting from providing the basic details to associating a fulfillment flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions with the Industry Service Excellence licenses</td></tr></tbody></table>

The following illustration helps you to understand the service process workflow and how each of the building blocks of the Service Process Studio helps to design this workflow. Data attributes, Omniscripts, screen flows, and preprocessors help you to design a streamlined request intake process, and Flow or Flow Orchestrator, and Integration Definition help you to design a fulfillment flow.

![Service Process Studio Workflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/serviceprocessstudio_workflow_242.png)

You can also use the Connect API to create a case from any third-party request intake process. For example, if you have an established banking application that has its own request intake process, the Connect API can be triggered from this request intake application. The Connect API creates a case record, which is used to manage the lifecycle of a service process request.

- **[Service Process Studio Data Attributes](https://help.salesforce.com/s/articleView?id=ind.spd_data_attributes.htm&release=264.0.0&type=5)**  
    Data attributes store information that a customer provides and later make it available for use in service processes.
- **[Service Process Studio Request Forms](https://help.salesforce.com/s/articleView?id=ind.spd_request_forms.htm&release=264.0.0&type=5)**  
    A request form is an intake form that helps service agents to gather information from customers easily. Create a request form and associate it with a service process definition. Service agents can launch this request form from the Action Launcher component and get started with customer service operations quickly and efficiently.
- **[Service Process Studio Preprocessors](https://help.salesforce.com/s/articleView?id=ind.spd_preprocessor.htm&release=264.0.0&type=5)**  
    A preprocessor represents business logic that must be run before creating a case for a service process request. For example, business logic for a checkbook request rejects a new request if there's an active request pending.
- **[Service Process Studio Fulfillment Flows](https://help.salesforce.com/s/articleView?id=ind.spd_fulfillment_flows.htm&release=264.0.0&type=5)**  
    A fulfillment flow represents the automation of the tasks required to complete a service process request after the case is created.
- **[Service Process Studio Integration Definitions](https://help.salesforce.com/s/articleView?id=ind.spd_integration_definitions.htm&release=264.0.0&type=5)**  
    An integration definition is a framework to set up integrations with different external endpoints quickly and efficiently.