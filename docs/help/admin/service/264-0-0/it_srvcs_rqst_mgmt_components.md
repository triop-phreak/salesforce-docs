---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03bef8878b335de7fcdd227f89563eb5ee6a873e0dd9063f5807d69d8a796f35
title: Request Management Components for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_rqst_mgmt_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_rqst_mgmt_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4641608292fc1c82c5b51201159b05c722b73eeb85e9c16ccea256b2b4b5886
description: Review the building blocks in IT Service that help manage the service requests for your employees.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Request Management Components for IT Services

Review the building blocks in IT Service that help manage the service requests for your employees.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

To manage service delivery effectively, understand these components of the Request Management system.

 
| Component | Description |
| --- | --- |
| Service Request | A formal request for a pre-approved, low-risk IT service or information. Unlike incidents, which report a service interruption, requests are routine needs such as software provisioning, hardware upgrades, or password resets. |
| Service Catalog | The centralized repository of all available IT services and products. Admins configure the catalog to determine which services are visible to employee users and what information employees must provide for each submission. |
| Service Catalog Item | An individual offering within the catalog. You can use templates to create service catalog items that include preconfigured attributes, intake forms, and fulfillment logic. |
| Attributes | The specific fields and data points, such as Operating System or Business Justification, shown to users during request intake to collect the information needed to create and process the request. |
| Intake form and flows | Unified Catalog uses an intake form interface to collect information from the users. When the user submits a form, it creates a service request record (such as a service request or incident). Each IT service template includes a prebuilt intake screen flow to handle data collection. In some cases, the flow uses third-party connectors to fetch external data, such as a list of assigned devices, to show to the user. |
| Fulfillment type | The method used to complete a service request. Fulfillment can be manual, where a task is routed to a support rep, or automated through fulfillment flows and third-party connectors. Certain fulfillment flows also include an additional step to orchestrate manager approval. |
| Fulfillment flows | The backend logic that carries a request from submission to closure. Many IT service templates include prebuilt fulfillment flows that use integrations with third-party connectors to automate fulfillment. |
| Third-Party Connectors | Integrations with external connections that allow Salesforce to communicate with other software, such as Okta or Microsoft Entra ID, to fetch data for intake or perform automated fulfillment actions. |