---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e8d7f7ed1541ef8d96a3cd633af9b9fc96b5f1171e54b9686d4bf963ad3e4e9
title: Quick Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-quick-action.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-quick-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d2232f5d72648ef0152d479f5bee7438d09898215a4376e38ed6abc337d23d4
products:
  - Salesforce Platform
---

# Quick Actions

Use a quick action to create a task or a case. Invoke existing quick actions, both global and object-specific, to create records, update records, or log calls.

For more information about creating global quick actions, see [Create Global Quick Actions](https://help.salesforce.com/HTViewHelpDoc?id=creating_global_actions.htm), and for more information on object-specific quick actions, see [Create Object-Specific Quick Actions](https://help.salesforce.com/HTViewHelpDoc?id=creating_object_specific_actions.htm), in Salesforce Help.

This object is available in API version 32.0 and later.

## Supported REST HTTP Methods

**URIs:**

-   Get a list of quick actions: `/services/data/vXX.X/actions/custom/quickAction`
-   Get a specific quick action: `/services/data/vXX.X/actions/custom/quickAction/quick_action_name`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

**Notes:** The only type of quick actions that can be invoked are create, update, and logACall.

## Inputs

All quick actions have the `contextId` input parameter. It’s a reference to the related record for the quick action. Other inputs vary according to the layout of the quick action. To determine inputs for a specific quick action, use the describe feature. For example, perform a GET with `/services/data/vXX.X/actions/custom/quickAction/Task/deferTask` to see the inputs for the quick action `deferTask`.

