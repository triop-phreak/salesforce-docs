---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed4f585c07fbaf426f2c476dac85c89655f75e9a7504d69aac16d19f33420cd8
title: Create Service Catalog Request Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/automate_flow_ref_elements_actions_create_svc_catalog_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.automate_flow_ref_elements_actions_create_svc_catalog_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 435ff9ca7fac006a8bbd875ae14f776a309b9efeb321e44bd556b6c9ef059359
description: This dynamic action creates or updates a service catalog request for a specific service process.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Service Catalog Request Action

This dynamic action creates or updates a service catalog request for a specific service process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">Unified Catalog Editions and Permissions.</a></td></tr></tbody></table>

## Select the Action

In Flow Builder, add an Action element to your flow. In the New Action window, search for Service Catalog Request, and then select **Create Service Catalog Request**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

 
| field | description |
| --- | --- |
| **Context Attributes** | Context attributes that contain the service process request details. |
| **Product Attributes** | Product attributes that contain the service process request details. |
| **Created From Record** | The ID of the source record to associate with the service catalog request. |
| **Submit Service Process Request** | Required. An Apex `SvcProcess_ServiceProcessDefinitionRequest` record that contains the service process request details. |
| **Process Type ID** | For Unified Catalog updates, the ID of the existing service request. When you provide an ID, the action updates the request instead of creating a request. |
| **Allows Update** | For Unified Catalog updates, indicates whether the action is in update mode. Set the value to true only when you provide a process type ID. Otherwise, the action rejects the request. |

## Store Output Values

 
| field | description |
| --- | --- |
| **Service Catalog Request Result** | An Apex `ServiceRequestCreationResult` record that contains the status, error messages, request ID, process type, and process type ID for the service catalog request that was created. Available only when using Unified Catalog. |

## Limitations

The action rejects an update when only **Process Type ID** or **Allows Update** is set. Provide both values to update a request.