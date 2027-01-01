---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de87dbb299eb37f8c8afa755e9d639af48d6dda4ade2658f300693679b40aecb
title: "MuleSoft for Flow: Integration Limits & Considerations"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_considerations_mulesoft_for_flow_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_considerations_mulesoft_for_flow_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c097fb0a99a9efcfba64814e17a3c18807a13f163355c804d41438c2bfa276e0
description: When establishing connections to external systems, keep these limitations in mind.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# MuleSoft for Flow: Integration Limits & Considerations

When establishing connections to external systems, keep these limitations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: Integration add-on. Exceptions are segment-triggered flows, activation-triggered flows, and broadcast flows, which don't require the MuleSoft for Flow: Integration add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase an add-on, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: Integration features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You can edit or delete connections only in the Automation app.

## General Limitations

- MuleSoft for Flow: Integration supports only in auto-layout, not freeform.
- You can’t use Transform View for the output of an External System Change-Triggered flow directly. Select a field from the $Event output in Inline View and then switch to Transform View to use that data as source data.
- Transform View supports the [global constants `True` or `False`](https://help.salesforce.com/s/articleView?id=platform.flow_ref_resources_globalconstants.htm&release=264.0.0&type=5 "Fixed, system-provided values.") for Boolean literal values. Select the constant from the available options. Don’t enter it manually.

## Reaching Per-Transaction Flow Limits

If your flow includes multiple actions and has been failing because it’s hitting [per-transaction flow limits](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_limit_transaction.htm&release=264.0.0&type=5 "Salesforce strictly enforces limits to ensure that any runaway flows don't monopolize shared resources in the multitenant environment. Per-transaction limits, which Apex enforces, govern flows. If an element causes the transaction to exceed governor limits, the system rolls back the entire transaction. The transaction rolls back even if the element has a defined fault connector path."), insert a [**Wait for Amount of Time**](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_wait_for_amount_of_time.htm&release=264.0.0&type=5 "Resume a flow interview after a specific amount of time.") element before the action in your flow. By setting the wait time to `1 minute`, the system can process the changes before continuing, which helps manage resource usage and makes sure that the workflow runs smoothly.

## Testing External System Change-Triggered Flows and Flows by Using Third-Party Connectors

The maximum number of records a test returns is 5 when testing an External System Change-Triggered flow or a flow that uses a third-party connector.

## Missed Triggers in Polling-Based Flow Automations

When polling a flow, sometimes flow automations can miss triggers.

## External System Change-Triggered Polling Failure Handling

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important

External System Change-Triggered flows use a poller to fetch records on the selected schedule.

**Polling Behavior and Deactivation**

- **Retries:** When polling fails, the flow tries again up to 3 consecutive times.
- **Automatic Deactivation:** Happens after the third consecutive poller failure. This behavior applies to poller-level failures (for example, authentication or connectivity), but doesn't apply to individual record-level failures.
- **Reactivation:** If poller failure deactivates the flow, resolve the underlying issue and reactivate the flow manually.

**Poller Limits and Exceptions**

- **Pre-execution Failures:** If the poller fails before execution starts, no fault path is available at the **Start** element.
- **Payload Limits:** A poll response that exceeds 128,000 characters (including data and metadata) exceeds the payload limit.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example

The flow creates a Sales Order in an external system when the status of an Opportunity changes to Closed Won in Salesforce.

- The flow polls every 5 minutes.
- At 1:00:00 PM, the system marks multiple opportunities as Closed Won. The flow polls at 1:00:00 PM and returns records that match the criteria and have a `lastModifiedDateTime` value greater than 12:55:00 PM. Salesforce returns 5 opportunities.
    
    Flow fetches these 5 opportunities and runs 5 flow interviews to process in the external system.
- The interviews timestamp is 1:00:00 PM, and the flow polls again at 1:05:00 PM. At 1:05:00 PM, the flow polls for records that match the criteria and have a `lastModifiedDateTime` value greater than 1:00:00 PM.

Salesforce processes data in the background. There’s a likelihood that an Opportunity closed at 1:00:00 PM was committed to the database at 1:00:05 PM with a 1:00:00 PM timestamp. If a record updates and results in a delay, it's possible that the trigger doesn't run.

## Agentforce Features: Dynamic Actions Limitations

Agentforce features in MuleSoft for Flow: Integration don’t support dynamic actions in third-party connectors. A flow can’t use Agentforce if it relies on dynamic metadata from these connectors: NetSuite, Salesforce, and Zendesk.

## Value Map Considerations and Limitations

Review run-time behavior, packaging requirements, and unsupported scenarios before you deploy integration flows.

**Run-Time Behavior**

- Value map lookups are forward-only, from source value to target value.
- Source values require unique values in each value map.
- Target values can repeat across rows.
- Unmapped source values trigger the default behavior setting of the value map.

**Default Behavior for Unmapped Values**

- **Fail the flow:** The flow returns an error and stops.
- **Pass through as an unmapped value:** The system returns the unmapped source value as output.
- **Define a default value:** The system returns a user-defined default target value.

**Global Resource Management**

- Manage value maps from Global Flow Resources.
- Delete value maps individually because list views don't support bulk deletion.
- Remove all flow references to a value map before you delete it.

**Input Mode and Flow Support Limits**

- Don't use Value Mapping input mode in the Start element for external triggers. The Start element doesn't support it.
- Reference variables or fields for sources because value maps don't support constant resources.

**Managed Packages**

- Use [Second-Generation Managed Packages (2GP)](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp.htm) as your primary packaging method for value maps.
- Add referenced value maps manually in [First-Generation Managed Packages (1GP)](https://developer.salesforce.com/docs/atlas.en-us.pkg1_dev.meta/pkg1_dev/sharing_apps.htm) because the package doesn't include them automatically.

For setup steps, see [Create and Manage Value Maps](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_manage_value_maps.htm&release=264.0.0&type=5 "Create, update, and delete value maps from the Global Flow Resources page to reuse mapping logic across flows."). To apply value mapping in Transform, see [Use a Value Map in Transform](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_manage_value_maps.htm&release=264.0.0&type=5 "Apply a value map in Transform to translate input values before writing them to a target field.").

## Limits & Considerations in Third-Party Connectors

**Connecting to an External System with Named Credentials**

To customize you connection security and manage API performance, you can use your own OAuth app - via [named credential with external credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_named_creds_and_ext_creds.htm&language=en_US) - with all supported connectors.

Here are general limitations in third-party connectors.

- The maximum number of returned records is 10,000 for the **Get <Records>** actions.
- The name of an external service can’t exactly match the name of a third-party connector. Use a unique name for an external service to avoid naming conflicts and issues in your flows.

Here are specific limits & considerations in third-party connectors.

- HubSpot Connector
    - If you attempt to associate a Salesforce Opportunity with a HubSpot Deal, the association fails.
- NetSuite Connector
    - Triggers and Get Records actions only support text-compatible custom fields. However, use the **Get Record** action to return all custom fields for a record, regardless of its data type.
    - When flows with NetSuite connections use MuleSoft for Flow: Integration Query Builder and trigger automatically, the system doesn’t return line items and lists. To return line items or lists, use the **Get Record** action with the relevant record type.
    - These fields aren't supported on the NetSuite Customer object: taxItem, taxSchedule, projectTemplate, and projectTemplateId.
        
        The underlying NetSuite REST API doesn't expose these fields for creating or updating Customer records. There’s currently no direct workaround in the connector. Instead, use one of these alternative methods:
        
        - Use custom fields and NetSuite automation to handle the data.
        - Update the fields manually in the NetSuite UI.
        - Contact NetSuite customer support to request that these fields be prioritized for their REST API.
- Microsoft Dynamics 365 Business Central Connector
    - When creating a Sales Invoice or Sales Order, enter a valid Customer Number. However, the Customer API doesn't require that all mandatory fields include values (such as Gen. Bus. Posting Group, Customer Posting Group, and Tax Area Code). Therefore, creating a Customer record through the API or a flow without these values is possible. If you use that Customer record to create a Sales Invoice or Sales Order, the operation fails with the `Error: Customer Posting Group must have a value in Customer.` error message. To ensure successful creation of Sales Invoices and Sales Orders, verify that the Customer Posting Group field populates for each customer record.
- Salesforce Connector
    - If you authenticate a Salesforce to Salesforce connection during authentication, the `OAUTH_APPROVAL_ERROR_GENERIC` error sometimes appears because the [security policy](https://help.salesforce.com/s/articleView?id=005132365&type=1&language=en_US) for [Connected Apps](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_overview.htm&type=5&language=en_US) requires explicit approval for those Connected Apps that created before the policy rollout. To resolve this issue, the destination organization's admin must explicitly approve the Connected Apps by completing the steps:
        
        - For the initial configuration, the Salesforce admin requires the Approve Uninstalled Connected Apps permission.
        - For established orgs, the Salesforce admin approves the Salesforce Connector Connected App.
        
        After one Salesforce admin approves the app, subsequent users can authenticate without needing the Approve Uninstalled Connected Apps permission.
    - After an API user successfully authenticates a connection but then runs a connection test, the test sometimes fails with the error `Connection test failed: The resource doesn't exist`**.** This failure occurs because, during the test, the connector attempts to run a query against the [Describe](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_describe.htm) endpoint of the Account [sObject](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_basic_info_get.htm). This endpoint request fails if the API user has insufficient permissions. To establish and test the connection, the user creating the connection requires these [permissions](https://help.salesforce.com/s/articleView?id=platform.security_data_access_mgmt.htm&type=5&language=en_US), which are via a Profile or permission set:
        - API Enabled
        - Read access to the Account sObject