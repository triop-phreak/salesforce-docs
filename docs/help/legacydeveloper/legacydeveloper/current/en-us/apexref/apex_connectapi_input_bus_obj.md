---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 5edac04a7e202d92ce1ec2cea1ffb75791b38671e0eb2d4f8efc1656a055f476
title: ConnectApi.BusObjInputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_bus_obj.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_bus_obj.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ab8bb64aa502edde2e3c8fadb60e7814898dc264bd6d1d135d0a6150bb5f942
description: A business objective, or goal.
---
# ConnectApi.BusObjInputRepresentation

A business objective, or goal.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| associations | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.BusObjAssociations​InputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_bus_obj_associations.htm "Business objective association.")\> | List of business objective associations. | Optional | 59.0 |
| description | String | Description of the business objective. | Optional | 59.0 |
| labelName | String | Label name of the business objective. | Required | 59.0 |