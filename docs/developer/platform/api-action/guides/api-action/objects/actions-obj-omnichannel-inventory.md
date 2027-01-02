---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b590a60bbbb69f98a9ece81443f09768d0053bf71b739b28a6845f050939179
title: Salesforce Omnichannel Inventory Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-omnichannel-inventory.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-omnichannel-inventory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59a4b3bda8ced3a534bdb2ac21d0c88138c9993b91caeef6f87cbebdb06e15ee
products:
  - Salesforce Platform
---

# Salesforce Omnichannel Inventory Actions

Manage inventory availability and provide omnichannel commerce experiences in flows with Salesforce Omnichannel Inventory.

For more information about using Omnichannel Inventory actions in flows, see [Salesforce Omnichannel Inventory Flow Core Actions](https://help.salesforce.com/HTViewHelpDoc?id=flow_ref_elements_oci_actions_list.htm) in Salesforce Help.

These actions are available in API version 51.0 and later.

Your org must have Salesforce Omnichannel Inventory enabled.

## Supported REST HTTP Methods

**URI:** Get a specific Omnichannel Inventory action: `/services/data/vXX.X/actions/standard/oci_action_name`

**Formats:** JSON, XML

**HTTP Methods:** GET

**Authentication:** `Authorization: Bearer token`

**Notes:** You can also call the corresponding Connect REST API endpoints or Apex ConnectApi methods. For more information, see [Omnichannel Inventory Resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_omnichannel_inventory_resources.htm) in the *Connect REST API Developer Guide* and [ConnectApi Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_connect_api.htm) in the *Apex Developer Guide*. In flows, Omnichannel Inventory action inputs and outputs use Apex-defined variables that map to input and output classes in the ConnectApi namespace.

