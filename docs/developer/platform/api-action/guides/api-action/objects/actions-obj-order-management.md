---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4731ae3882c13c19147adf85a215e132ede9e9b7d467f0799fac85e31f06f0a8
title: Salesforce Order Management Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-order-management.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-order-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 623425ec9d2d2eeb71b677d56ddc8009a45765eeb4b180d585c6666dada65fc8
products:
  - Salesforce Platform
---

# Salesforce Order Management Actions

Manage, fulfill, and service orders in flows with Salesforce Order Management.

For more information about using Order Management actions in flows, see [Salesforce Order Management Flow Core Actions](https://help.salesforce.com/HTViewHelpDoc?id=flow_ref_elements_om_actions_list.htm) in Salesforce Help.

These actions are available in API version 48.0 and later.

Your org must have a Salesforce Order Management license.

## Supported REST HTTP Methods

**URI:** Get a specific Order Management action: `/services/data/vXX.X/actions/standard/om_action_name`

**Formats:** JSON, XML

**HTTP Methods:** GET

**Authentication:** `Authorization: Bearer token`

**Notes:** You can also call the corresponding Connect REST API endpoints or Apex ConnectApi methods. For more information, see [Order Management Resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_order_management_resources.htm) in the *Connect REST API Developer Guide* and [ConnectApi Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_connect_api.htm) in the *Apex Developer Guide*. In flows, Order Management action inputs and outputs use Apex-defined variables that map to input and output classes in the ConnectApi namespace.

