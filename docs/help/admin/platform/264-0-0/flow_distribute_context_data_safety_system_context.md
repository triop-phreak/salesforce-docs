---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 363b85c7610c51d46671f216045c10c6019a10057b71fd0e57e1d752dfa0f046
title: Data Safety When Running Screen and Autolaunched Flows in System Context
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_distribute_context_data_safety_system_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_distribute_context_data_safety_system_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05a88a6dbd10d85f03199dd853443b94104a2d810a5d5b5cb604e097d72e4e06
description: Screen flows and autolaunched flows without triggers can expose more data than intended. This potential issue primarily affects Experience Cloud sites accessed by external users. Configure proper user permissions for field-level and record-level security instead of running flows in system context. When system context is necessary, use only the minimum fields and records required.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Data Safety When Running Screen and Autolaunched Flows in System Context

Screen flows and autolaunched flows without triggers can expose more data than intended. This potential issue primarily affects Experience Cloud sites accessed by external users. Configure proper user permissions for field-level and record-level security instead of running flows in system context. When system context is necessary, use only the minimum fields and records required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

To control what data your users can access, follow these guidelines and suggested workarounds.

## Restrict User Access to Data in Screen Flows

Run screen flows in user context whenever possible, because it enforces permissions that restrict user access to data. When you run a screen flow in system context, especially system context without sharing, it doesn’t enforce permissions for users, increasing the chance of unintended data sharing. There are other, safer ways to grant access to users than running a flow in system context.

Instead of setting the entire screen flow to run in system context, use the Subflow element to launch a flow that performs actions that require permissions beyond what the running user has.

If your screen flow or autolaunched flow must never inherit elevated permissions from a system-context caller, select **User Context–Enforces User Permissions** in the flow version properties. This option guarantees that the flow always runs with the running user's access level regardless of what invokes it, without requiring you to restructure the flow. It's available for screen flows and autolaunched flows on API version 68.0 and later.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example You want to assign a permission set to a user as part of a screen flow that requires permissions the running user doesn’t have. Build an autolaunched flow with no trigger that runs in system context and assigns the permission set to the user. Then, build your screen flow running in user context and add a Subflow element to launch the autolaunched flow.

## Store Specific Fields in Get Records Elements

When you override an autolaunched flow (no trigger) or screen flow to run in system context, and use a Get Records element to pass records into a screen component, action, or another flow, specify which fields to store by selecting **Choose fields and let Salesforce do the rest** instead of selecting **Automatically store all fields**. If you pass in the entire record variable or record collection from a Get Records element to a screen component, an action, or another flow, the flow doesn’t know which fields are needed, so it retrieves all the fields the user can access. When you select **Choose fields and let Salesforce do the rest** and specify fields, Salesforce stores only the fields you need, reducing the number of fields that are exposed to users.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example In a screen flow, you get records for a record collection used in a Data Table component. In the associated Get Records element, store only the fields that you want to show in the Data Table component or reference elsewhere on a screen.

## Protect Sensitive Data in Custom Metadata Types and Custom Settings

Flows can read public custom metadata types and custom settings regardless of the running user’s permissions. In flows that run on API version 64.0 and later, a screen can show fields from custom metadata type records and custom setting records that a Get Records element retrieves. The screen shows these fields even when the running user doesn’t have access to them.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Don’t store sensitive information in public custom metadata types or custom settings that you retrieve in a screen flow.

## Specify Fields and Records in Flows on Experience Cloud Sites

When you run in system context and use a Create Records, Update Records, or Delete Records element in a screen flow on an Experience Cloud site, limit the number of fields and records to only those that you intend the user to edit.

- For Create Records elements, for How to set record field values, select **Manually** and specify each field to use when creating the record.
- For Update Records elements, for How to Find Records and Set Their Values, select **Specify conditions to identify records, and set fields individually**. Use filter conditions to find the records to update and then specify the fields to update.
- For Delete Records elements, for How to Find Records to Delete, select **Specify conditions** and use filter conditions to find the records to delete.

If you use a record variable or record collection in a Create Records, Update Records, or Delete Records element, use a Transform element first to filter out fields that you don’t want edited. See [Transform Data in a Flow](https://help.salesforce.com/s/articleView?language=en_US&id=platform.flow_build_logic_transform.htm&type=5). Then, in a Create Records, Update Records, or Delete Records element, select the record variable or record collection that the Transform element generates.

## Considerations for Running Screen Actions

Keep these considerations in mind when you use an Action Button component to trigger a screen action or when you want to trigger a screen action automatically based on changes to the input values.

- Check the flow run context of an autolaunched flow that’s called by a screen action. The autolaunched flow can run in a different context than your screen flow, potentially exposing more data than you want. Consider keeping the autolaunched flow running in user context. If the autolaunched flow needs to run in system context, use the suggestions in the [Restrict User Access to Data in Screen Flows](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_context_data_safety_system_context.htm&release=264.0.0&type=5), [Store Specific Fields in Get Records Elements](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_context_data_safety_system_context.htm&release=264.0.0&type=5), and [Specify Fields and Records in Flows on Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_context_data_safety_system_context.htm&release=264.0.0&type=5) sections to modify the flow and keep your data safe.
- Use an autolaunched flow called by a screen action only to find data or perform calculations. To create, update, or delete records, use a Create Records, Update Records, or Delete Records element in the screen flow or use a different flow that’s launched by a Subflow element.
- Reference a screen action only in the screen element where the screen action is configured. To reference the screen action’s output somewhere else in the flow, run the screen action's autolaunched flow again in a Subflow element and reference the Subflow element’s outputs instead.

## Check Inputs and Outputs of Flows Launched by Subflow Elements Running in System Context

Follow these guidelines when you configure a flow launched by a Subflow element that’s running in system context.

- Make variables available for input and output only if you plan to use them in the flow that launches the referenced flow. Unused input and output variables can expose users to unnecessary data.
- Avoid passing in inputs to a referenced flow that are easy to guess. For example, if you pass in the company email address of a record and the company email addresses follow the pattern firstname.lastname@company.com, it’s easy to guess another record’s email address and have access to that other record.
- Make sure a referenced flow includes only output values that are directly used in the flow that launched it. For example, if you need only a collection of contact record birthdays, don’t also return all information about the contacts or the contact's accounts.

#### See Also

- [Flow Run Context](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_context.htm&release=264.0.0&type=5 "Flows run in user context or system context. For a flow running in user context, the running user’s profile and permission sets determine the object permissions and field-level access of the flow. For a flow that runs in system context, whether it runs with or without sharing determines its data access. Understanding context helps you control what your flows can read and update on behalf of your users.")
- [_Salesforce Help_: Securely Share Your Experience Cloud Sites with Guest Users](https://help.salesforce.com/s/articleView?id=platform.networks_secure_community.htm&type=5&language=en_US)
- [_Medium Blog for Salesforce Architects_: Building Secure Screen Flows For External User Access](https://medium.com/salesforce-architects/building-secure-screen-flows-for-external-user-access-0d925cecf564)