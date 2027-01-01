---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acffe4e2d50fb870ca9cb3abdeaa34170e1b2cf846756fd9a93bc1251d97042a
title: Create Catalog Request Event Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/automate_flow_ref_elements_actions_create_catalog_request_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.automate_flow_ref_elements_actions_create_catalog_request_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d01ae87f51a0820ca24170da4251a013c06daaaf93d1e5795c0f399e57f2d2bc
description: This generic action creates or updates a service catalog request from a service process definition request.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Catalog Request Event Action

This generic action creates or updates a service catalog request from a service process definition request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">Unified Catalog Editions and Permissions.</a></td></tr></tbody></table>

## Select the Action

In Flow Builder, add an Action element to your flow. In the New Action window, search for Create Catalog Request Event, and then select **Create Catalog Request Event**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

 
| field | description |
| --- | --- |
| **Service Process Definition Request** | Required. An Apex `SvcProcess_ServiceProcessDefinitionRequest` record that contains the service process request details. |

## Store Output Values

 
| field | description |
| --- | --- |
| **Request Outcome Number** | The request identifier for the service catalog request record that was created. |
| **Service Request Creation Result** | An Apex `ServiceRequestCreationResult` record that contains the status, error messages, request ID, process type, and process type ID for the service catalog request that was created. Available only when using Unified Catalog. |

## Limitations

The action rejects an update when only **Process Type ID** or **Allows Update** is set. Provide both values to update a request when setting up the service process definition request.