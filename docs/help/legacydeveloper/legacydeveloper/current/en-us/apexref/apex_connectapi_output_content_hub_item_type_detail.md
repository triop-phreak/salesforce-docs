---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 524640d1ef1afdcc8eb651a87aa03fe833c52476c8858c04383fe4ba105dd768
title: ConnectApi.ContentHubItemTypeDetail
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_content_hub_item_type_detail.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_content_hub_item_type_detail.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e293d08e301b6b6b35a07609f1aeaa687e933a2d0d2259891ace60b89efc476d
description: The details of an item type associated with a repository folder.
---
# ConnectApi.ContentHubItemTypeDetail

The details of an item type associated with a repository folder.

Subclass of [ConnectApi.AbstractContentHubItemType](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_content_hub_item_type.htm "An item type associated with a repository folder.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| fields | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​ContentHub​FieldDefinition](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_content_hub_field_definition.htm#apex_connectapi_output_content_hub_field_definition "A field definition.")\> | A list of fields that the context user is allowed to set in the metadata of this item type. | 39.0 |