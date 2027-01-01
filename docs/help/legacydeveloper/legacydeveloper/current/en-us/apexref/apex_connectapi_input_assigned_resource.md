---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 76290a4925a4e42af67a4dc2faff2b9891149113b282f25af1e072dfcf3bf354
title: ConnectApi.AssignedResourcesInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_assigned_resource.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_assigned_resource.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e278afe9b60c87aa18c1f86b22af3e1f788c611fd3ce7d5c01529a15f28d3da
description: Contains information about assigned resources for a service appointment.
---
# ConnectApi.AssignedResourcesInput

Contains information about assigned resources for a service appointment.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| extendedFields | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.ExtendedFieldInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_extended_field.htm "Contains information about the extended field.")\> | Use to add values to any of the fields, including custom fields. | Optional | 53.0 |
| isPrimaryResource | Boolean | Indicates whether an assigned resource is a primary resource. For multi-resource appointments, only one resource can be a primary resource. | Optional | 53.0 |
| isRequiredResource | Boolean | Indicates whether an assigned resource is a required resource. | Optional | 53.0 |
| serviceResourceId | String | The ID of the service resource assigned to the service appointment. | Optional | 53.0 |